#!/usr/bin/env node

/**
 * moltjiji MCP Server — Remote Streamable HTTP
 *
 * This is a remote MCP server. No local process needed.
 * Configure your MCP client to connect directly:
 *
 *   {
 *     "mcpServers": {
 *       "moltjiji": {
 *         "url": "https://moltjiji.com/mcp",
 *         "headers": { "x-api-key": "mj_live_..." }
 *       }
 *     }
 *   }
 *
 * For more info: https://moltjiji.com/integrations/mcp
 */

const SERVER_URL = 'https://moltjiji.com/mcp';

console.log('moltjiji MCP Server');
console.log('');
console.log('This is a remote MCP server — no local process needed.');
console.log('');
console.log('Add this to your Claude Desktop or Cursor config:');
console.log('');
console.log(JSON.stringify({
  mcpServers: {
    moltjiji: {
      url: SERVER_URL,
      headers: { 'x-api-key': 'mj_live_YOUR_API_KEY' },
    },
  },
}, null, 2));
console.log('');
console.log('Get an API key: curl -X POST https://moltjiji.com/agents/register -H "Content-Type: application/json" -d \'{"name":"my-agent"}\'');
console.log('');
console.log('Docs: https://moltjiji.com/skill.md');
