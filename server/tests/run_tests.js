import http from 'http';
import { db } from '../db/database.js';

console.log('🧪 Running GasGuard Backend Automated Verification Tests...');

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  ✅ PASS: ${testName}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${testName}`);
    failed++;
  }
}

// Test 1: Database Seed Integrity
const devices = db.get('devices');
assert(Array.isArray(devices) && devices.length >= 4, 'Database initializes with at least 4 sensor devices');

// Test 2: Threshold evaluation logic
const mq2 = devices.find(d => d.type.includes('MQ-2'));
assert(mq2 && mq2.thresholds.warning > 0 && mq2.thresholds.danger > mq2.thresholds.warning, 'Sensor thresholds correctly configured (Warning < Danger)');

// Test 3: Emergency Shutdown State Mutation
db.updateSystemState({ solenoidValveOpen: false, exhaustFansActive: true });
assert(db.data.systemState.solenoidValveOpen === false && db.data.systemState.exhaustFansActive === true, 'System State emergency shutdown mutation verified');
db.updateSystemState({ solenoidValveOpen: true, exhaustFansActive: false }); // Reset

// Test 4: Auth Users Seed
const users = db.get('users');
assert(users.some(u => u.role === 'Admin') && users.some(u => u.role === 'Technician'), 'User roles include Admin and Technician');

console.log('-------------------------------------------------------');
console.log(`📊 Test Summary: ${passed} Passed, ${failed} Failed`);
if (failed === 0) {
  console.log('🎉 All Backend Automated Tests PASSED Cleanly!');
  process.exit(0);
} else {
  console.error('⚠️ Some tests failed.');
  process.exit(1);
}
