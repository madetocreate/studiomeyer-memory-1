import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');
const manifest = JSON.parse(read('product-manifest.json'));
assert.equal(manifest.schemaVersion, 2, 'Memory product manifest schema 2 required');
assert.equal(manifest.currency, 'EUR');
assert.equal(manifest.billingInterval, 'month');

const { profiles, defaultProfile, plans, connection, hosting, burstLimit } = manifest;
for (const name of ['kern', 'pflege', 'admin', 'directory']) {
  const profile = profiles[name];
  for (const list of [profile, profile.withApps]) {
    assert.equal(list.names.length, list.count, `Invalid tool count for ${name}`);
    assert.equal(new Set(list.names).size, list.count, `Duplicate tools for ${name}`);
    assert(!list.names.includes('nex_sm_bridge'), 'Retired tool in registry');
  }
}
assert.deepEqual(manifest.tools, profiles[defaultProfile], 'Default tool registry differs from its profile');
const subscriptionPlans = [plans.free, plans.pro, plans.team];
for (const plan of subscriptionPlans) {
  assert(Number.isFinite(plan.monthlyEur) && plan.monthlyEur >= 0, 'Invalid subscription price');
}
assert.equal(plans.custom.monthlyEur, null);
assert.equal(plans.custom.availability, 'on request');

const prices = subscriptionPlans.map(p => `${p.name} €${p.monthlyEur}`).join(', ') +
  `, ${plans.custom.name} ${plans.custom.availability}`;
const count = value => value === -1 ? 'Unlimited' : value.toLocaleString('en-US');
const included = feature => feature ? 'Yes' : 'No';
const limits = [
  '| Plan | Entities | Active facts | Active learnings | Requests/day | Automatic reranking | Agentic search |',
  '| --- | ---: | ---: | ---: | ---: | --- | --- |',
  ...subscriptionPlans.map(({ name, limits: l, search }) => {
    const quotas = [l.maxEntities, l.maxObservations, l.maxLearnings, l.maxApiCallsPerDay].map(count);
    return `| **${name}** | ${quotas.join(' | ')} | ${included(search.reranking)} | ${included(search.agenticSearch)} |`;
  }),
].join('\n');
const routes = {
  kern: '/mcp?profile=kern',
  pflege: '/mcp?profile=pflege',
  admin: new URL(connection.endpoint).pathname,
  directory: '/mcp-directory',
};
const profileTable = [
  '| Profile | Endpoint | Without MCP Apps | With MCP Apps |',
  '| --- | --- | ---: | ---: |',
  ...Object.entries(routes).map(([name, path]) => {
    const profile = profiles[name];
    const url = new URL(path, connection.endpoint);
    return `| \`${name}\`${name === defaultProfile ? ' (default)' : ''} | \`${url}\` | ${profile.count} | ${profile.withApps.count} |`;
  }),
].join('\n');
const rateLines = subscriptionPlans.map(p =>
  `    - ${p.name}: ${count(p.limits.maxApiCallsPerDay)} calls/day`).join('\n');

const values = {
  monthly_prices: prices,
  existing_accounts: manifest.existingAccounts,
  profile_table: profileTable,
  profile_counts: JSON.stringify(Object.fromEntries(Object.entries(profiles).map(([name, p]) =>
    [name, { withoutApps: p.count, withApps: p.withApps.count }]))),
  directory_tools: profiles.directory.names.map(tool => `\`${tool}\``).join(', '),
  limit_table: limits,
  rate_lines: rateLines,
  burst_limit: String(burstLimit.defaultRequestsPerMinute),
  hosting_country: hosting.country,
  hosting_city: hosting.city,
  hosting_provider: hosting.provider,
  endpoint: connection.endpoint,
  origin: new URL(connection.endpoint).origin,
  server_version: manifest.serverVersion,
  scopes: manifest.scopes.map(scope => `\`${scope}\``).join(', '),
};
function render(name) {
  return read(`templates/${name}.in`).replace(/\{\{([a-z_]+)\}\}/g, (_, key) => {
    assert(Object.hasOwn(values, key), `Unknown fact ${key}`);
    return values[key];
  });
}
const updates = new Map(['README.md', 'openapi.yaml', 'server.json', 'ECOSYSTEM.md'].map(name => [name, render(name)]));
const postmanPath = 'postman/StudioMeyer-Memory-API.postman_collection.json';
const collection = JSON.parse(read(postmanPath));
collection.info.description = `StudioMeyer Memory REST requests. Start with POST /api/signup. See ${values.origin}/openapi.json for the supported data API. For MCP, connect to ${connection.endpoint} and use tools/list to see the tools available to your profile. Monthly prices for new subscriptions · ${prices}. ${manifest.existingAccounts}`;
collection.variable.find(v => v.key === 'base_url').value = values.origin;
const exportRequest = collection.item.flatMap(group => group.item)
  .find(item => item.request.url.raw === '{{base_url}}/api/export');
exportRequest.name = 'Export Markdown snapshot';
updates.set(postmanPath, JSON.stringify(collection, null, 2) + '\n');

const check = process.argv.includes('--check');
for (const [name, text] of updates) {
  if (read(name) === text) continue;
  if (check) {
    console.error(`Product facts drift: ${name}`);
    process.exitCode = 1;
  } else {
    writeFileSync(new URL(name, root), text);
  }
}
if (!process.exitCode) console.log(`Documentation facts match Memory ${manifest.serverVersion}`);
