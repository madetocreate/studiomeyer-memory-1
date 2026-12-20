import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');
const manifest = JSON.parse(read('product-manifest.json'));
if (manifest.tools.count !== manifest.tools.names.length || new Set(manifest.tools.names).size !== manifest.tools.count) throw new Error('Invalid tool registry');
// The release manifest exports the same catalog as the full hosted MCP profile.
if (manifest.tools.names.includes('nex_sm_bridge')) throw new Error('Tool registry contains the retired nex_sm_bridge');
const hostedToolCount = manifest.tools.count;
const count = value => value < 0 ? 'Unlimited' : value.toLocaleString('en-US');
const plans = Object.entries(manifest.plans);
if (manifest.schemaVersion !== 2) throw new Error('Memory product manifest schema 2 required');
const included = feature => feature ? 'Yes' : 'No';
const pricing = [
  '| Plan | Monthly price | Entities | Active facts | Active learnings | Requests/day | Automatic reranking | Agentic search |',
  '| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |',
  ...plans.map(([,p]) => {
    const l = p.limits;
    return `| **${p.name}** | €${p.monthlyEur} | ${count(l.maxEntities)} | ${count(l.maxObservations)} | ${count(l.maxLearnings)} | ${count(l.maxApiCallsPerDay)} | ${included(p.search.reranking)} | ${included(p.search.agenticSearch)} |`;
  }),
].join('\n');
const rateLines=plans.map(([,p])=>`    - ${p.name} (${p.monthlyEur} EUR/month): ${count(p.limits.maxApiCallsPerDay)} calls/day`).join('\n')+`\n    - MCP burst: ${manifest.burstLimit.defaultRequestsPerMinute} requests/minute/tenant by default, configurable separately.`;
const values={memory_ecosystem_row:`| **[Memory](https://github.com/studiomeyer-io/studiomeyer-memory)** | ${hostedToolCount} | \`${manifest.connection.endpoint.replace('https://','')}\` | Free / ${manifest.plans.pro.monthlyEur}€ / ${manifest.plans.team.monthlyEur}€ |`,hosting_country:manifest.hosting.country,burst_limit:String(manifest.burstLimit.defaultRequestsPerMinute),hosting_city:manifest.hosting.city,hosting_provider:manifest.hosting.provider,hosted_tool_count:String(hostedToolCount),server_version:manifest.serverVersion,pricing_table:pricing,rate_lines:rateLines};
const render=name=>read(`templates/${name}.in`).replace(/\{\{([a-z_]+)\}\}/g,(_,key)=>{if(!(key in values))throw new Error(`Unknown fact ${key}`);return values[key];});
const updates=new Map(['README.md','openapi.yaml','server.json','ECOSYSTEM.md'].map(name=>[name,render(name)]));
const postmanPath='postman/StudioMeyer-Memory-API.postman_collection.json';
const collection = JSON.parse(read(postmanPath));
collection.info.description = `The default hosted /mcp endpoint lists ${hostedToolCount} tools. This collection covers REST requests. Supported data API: https://memory.studiomeyer.io/openapi.json. Get started with POST /api/signup.`;
updates.set(postmanPath, JSON.stringify(collection, null, 2) + '\n');
const check=process.argv.includes('--check');let drift=false;
for(const [name,text] of updates)if(read(name)!==text){if(check){console.error(`Product facts drift: ${name}`);drift=true;}else writeFileSync(new URL(name,root),text);}
if(drift)process.exitCode=1;else console.log(`Documentation facts match Memory ${manifest.serverVersion} (${hostedToolCount} hosted tools)`);
