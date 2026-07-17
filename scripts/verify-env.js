const fs = require('fs');
const path = require('path');

const required = ['PORT', 'DB_PATH', 'NODE_ENV'];
const envPath = path.join(process.cwd(), '.env');

if (!fs.existsSync(envPath)) {
  console.log('No .env file found — copy .env.example first');
  process.exit(1);
}

const env = fs.readFileSync(envPath, 'utf8');
const keys = env.split('\n').filter(l => l && !l.startsWith('#')).map(l => l.split('=')[0]);
const missing = required.filter(k => !keys.includes(k));

if (missing.length) {
  console.log(`Missing env vars: ${missing.join(', ')}`);
  process.exit(1);
}

console.log('Environment verified ✓');
