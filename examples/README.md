# StudioMeyer Memory · Examples

Code examples for integrating [StudioMeyer Memory](https://memory.studiomeyer.io) into your AI agents.

## Examples

| File | Language | Description |
|------|----------|-------------|
| [01-basic-usage.py](01-basic-usage.py) | Python | Store memories, search and create entities |
| [02-langchain-integration.py](02-langchain-integration.py) | Python | LangChain tools with persistent memory |
| [03-crewai-integration.py](03-crewai-integration.py) | Python | CrewAI multi-agent shared memory |
| [04-typescript-basic.ts](04-typescript-basic.ts) | TypeScript | Basic REST API usage with fetch |
| [05-import-chatgpt.py](05-import-chatgpt.py) | Python | Import ChatGPT history |
| [06-sdk-usage.py](06-sdk-usage.py) | Python | Read current monthly prices from the public product catalog |

## Quick Start

From this directory, install Requests in your Python environment and check the current monthly plans.

```bash
python -m pip install requests
python 06-sdk-usage.py
```

This example reads the public catalog without signing in. The other examples can write records to your account. For those, [create a key and verify your email](../README.md#rest-api), then set `NEX_API_KEY` in your environment. Use a test account with sample data. Check each file for additional dependencies.

The ChatGPT importer sends the selected file to the server for analysis. To preview it, run `python 05-import-chatgpt.py conversations.json`. Add `--import` only when you want to save records.

## License

MIT
