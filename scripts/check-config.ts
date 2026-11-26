import { getUnsetSetupEntries } from '../src/config/setup';

const { required, optional } = getUnsetSetupEntries();
const strict = process.env.STRICT_CONFIG === 'true';

console.log('\nResonans Setup Checklist');
console.log('========================\n');

console.log(`REQUIRED (${required.length} unset):`);
if (required.length === 0) {
  console.log('  All required values are configured.');
} else {
  for (const item of required) {
    const tag = item.critical ? ' [CRITICAL]' : '';
    console.log(`  -${tag} ${item.key} (${item.label}) -> ${item.usedIn}`);
    if (item.note) {
      console.log(`      Note: ${item.note}`);
    }
  }
}

console.log(`\nOPTIONAL (${optional.length} unset):`);
if (optional.length === 0) {
  console.log('  All optional values are configured.');
} else {
  for (const item of optional) {
    console.log(`  - ${item.key} (${item.label}) -> ${item.usedIn}`);
  }
}

console.log('');

if (strict && required.length > 0) {
  console.error(
    `STRICT_CONFIG=true failed: ${required.length} required configuration value(s) remain unset.`
  );
  process.exit(1);
}
