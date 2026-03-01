// Algorithm Practice - Functional Approach
// Run with: node algorithms/functional-patterns.js

import * as R from 'ramda';

console.log('🧮 Functional Programming Practice\n');

// ============================================================================
// Pattern 1: Array Transformations
// ============================================================================

console.log('--- Pattern 1: Array Transformations ---');

const users = [
  { name: 'Alice', email: 'alice@test.com', active: true },
  { name: 'Bob', email: 'bob@test.com', active: false },
  { name: 'Carol', email: 'carol@test.com', active: true }
];

// Example: Extract active users' emails in uppercase
const getActiveEmails = R.compose(
  R.map(R.toUpper),
  R.map(R.prop('email')),
  R.filter(R.propEq('active', true))
);

console.log('Active emails:', getActiveEmails(users));
console.log();

// ============================================================================
// Pattern 2: Data Grouping
// ============================================================================

console.log('--- Pattern 2: Data Grouping ---');

const groupByRole = R.groupBy(R.prop('role'));

const usersWithRoles = [
  { name: 'Alice', role: 'admin' },
  { name: 'Bob', role: 'user' },
  { name: 'Carol', role: 'admin' }
];

console.log('Grouped by role:', groupByRole(usersWithRoles));
console.log();

// ============================================================================
// Pattern 3: Object Transformations
// ============================================================================

console.log('--- Pattern 3: Object Transformations ---');

const updateSettings = R.evolve({
  settings: {
    theme: R.toUpper,
    notifications: R.not
  }
});

const user = {
  name: 'Alice',
  settings: { theme: 'dark', notifications: true }
};

console.log('Updated user:', updateSettings(user));
console.log();

// ============================================================================
// Pattern 4: Safe Data Handling
// ============================================================================

console.log('--- Pattern 4: Safe Data Handling ---');

const getUserEmail = R.compose(
  R.defaultTo('no-email@example.com'),
  R.prop('email')
);

const safeParseJson = R.tryCatch(
  JSON.parse,
  R.always({})
);

console.log('Email from valid user:', getUserEmail({ email: 'test@test.com' }));
console.log('Email from invalid user:', getUserEmail({}));
console.log('Safe JSON parse (valid):', safeParseJson('{"test": true}'));
console.log('Safe JSON parse (invalid):', safeParseJson('invalid json'));
console.log();

// ============================================================================
// PRACTICE PROBLEMS
// ============================================================================

console.log('--- Practice Problems ---\n');

// Problem 1: Two Sum
// Given array of numbers, find indices of two numbers that add to target
const twoSum = (nums, target) => {
  // TODO: Implement using functional patterns
  // Hint: Use R.addIndex(R.map) to track indices
  return 'TODO';
};

console.log('Two Sum [2,7,11,15], target 9:', twoSum([2, 7, 11, 15], 9));
// Expected: [0, 1]

// Problem 2: Group Anagrams
// Group strings that are anagrams of each other
const groupAnagrams = (words) => {
  // TODO: Use R.groupBy with a custom key function
  // Hint: Sort characters in each word to create the key
  return 'TODO';
};

console.log(
  'Group Anagrams:',
  groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])
);
// Expected: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]

// Problem 3: Find Duplicates
// Find all duplicate numbers in an array
const findDuplicates = (nums) => {
  // TODO: Use R.groupBy, R.filter, R.keys
  return 'TODO';
};

console.log('Find Duplicates:', findDuplicates([1, 2, 3, 2, 1, 4]));
// Expected: [1, 2]

console.log('\n✅ Practice session complete!');
console.log('💡 Next: Implement the TODO functions above\n');
