import fs from 'node:fs';
import path from 'node:path';

const required = [
  'package.json',
  'app/page.tsx',
  'app/api/conversations/route.ts',
  'src/scoring/rules.ts',
  'src/connectors/douyin-shop.ts',
  'prisma/schema.prisma',
  'docs/product-spec.md',
  'docs/architecture.md'
];

const missing = required.filter((file) => !fs.existsSync(path.resolve(file)));
if (missing.length) {
  console.error(JSON.stringify({ ok: false, missing }, null, 2));
  process.exit(1);
}

console.log(JSON.stringify({ ok: true, checked: required.length }, null, 2));
