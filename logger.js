"use strict";

const logs = [];
const MAX_LOGS = 300;

function addLog(...parts) {
  const message = parts.map((part) => {
    if (part instanceof Error) return part.stack || part.message;
    if (typeof part === "string") return part;
    try { return JSON.stringify(part); } catch { return String(part); }
  }).join(" ");

  const formatted = `[${new Date().toLocaleTimeString()}] ${message}`;
  console.log(formatted);
  logs.push(formatted);
  if (logs.length > MAX_LOGS) logs.shift();
}

function getLogs() {
  return [...logs];
}

module.exports = { addLog, getLogs };
