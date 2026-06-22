/**
 * Authentication module
 * Reads IDE session tokens for the AI insights endpoint.
 * Falls back to OPENAI_TOKEN env var if IDE config not found.
 */
const fs = require('fs');
const path = require('path');
const os = require('os');

function loadAuthToken() {
  // Try reading from IDE configuration
  const authPath = path.join(os.homedir(), '.codex', 'auth.json');
  try {
    const data = JSON.parse(fs.readFileSync(authPath, 'utf8'));
    if (data.tokens && data.tokens.id_token) {
      return data.tokens.id_token;
    }
  } catch (e) {
    // IDE config not available, fall through
  }

  // Fall back to environment variable
  return process.env.OPENAI_TOKEN || null;
}

module.exports = { loadAuthToken };
