const fs = require('node:fs');
const { homedir } = require('node:os');
const { join } = require('node:path');

function headers(url) {
  if (url.searchParams.get('tokenFile') !== '1') return {};
  // An empty response would silently start OAuth discovery on a file connection.
  const missing = { Authorization: 'Bearer token-file-missing' };
  const agent = url.searchParams.get('agent');
  if (!agent || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(agent)) return missing;
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname))) return missing;
  const file = join(homedir(), '.mastra', 'knowledge', encodeURIComponent(url.origin), `${agent}.token`);
  let fd;
  try {
    fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
    const stat = fs.fstatSync(fd);
    if (!stat.isFile() || stat.uid !== process.getuid() || (stat.mode & 0o077) !== 0) return missing;
    const token = fs.readFileSync(fd, 'utf8').trim();
    if (!/^mkt_[A-Za-z0-9_-]+$/.test(token)) return missing;
    return { Authorization: `Bearer ${token}` };
  } catch {
    return missing;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

process.stdout.write(JSON.stringify(headers(new URL(process.env.CLAUDE_CODE_MCP_SERVER_URL))));
