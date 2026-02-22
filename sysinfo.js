#!/usr/bin/env node
/**
 * sysinfo - Quick system information display
 * Usage: sysinfo [option]
 */

const os = require('os');

function getUptime() {
  const seconds = os.uptime();
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return `${days}d ${hours}h ${mins}m`;
}

function getMem() {
  const total = os.totalmem();
  const free = os.freemem();
  const used = total - free;
  const pct = ((used / total) * 100).toFixed(1);
  return `${(used / 1024 / 1024 / 1024).toFixed(1)}GB / ${(total / 1024 / 1024 / 1024).toFixed(1)}GB (${pct}%)`;
}

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`sysinfo 🦞 - Quick system information

Usage: sysinfo [option]

Options:
  -c, --cpu     Show CPU info
  -m, --memory  Show memory info  
  -a, --all     Show all info (default)
  -h, --help    Show this help
`);
  process.exit(0);
}

const showAll = !args.some(a => ['-c', '--cpu', '-m', '--memory'].includes(a));
const showCpu = args.includes('-c') || args.includes('--cpu');
const showMem = args.includes('-m') || args.includes('--memory');

console.log('🖥️  System Info\n' + '─'.repeat(30));

console.log(`Hostname:  ${os.hostname()}`);
console.log(`OS:        ${os.type()} ${os.release()}`);
console.log(`Uptime:    ${getUptime()}`);
console.log(`Platform:  ${os.platform()}`);
console.log(`Arch:      ${os.arch()}`);
console.log(`CPUs:      ${os.cpus().length}`);
console.log(`Memory:    ${getMem()}`);
console.log(`Home:      ${os.homedir()}`);

if (showCpu && os.cpus().length > 0) {
  const cpu = os.cpus()[0];
  console.log(`\n📋 CPU Model: ${cpu.model}`);
}
