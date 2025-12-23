module.exports = {
  preset: 'react-native',

  testMatch: [
    '**/__tests__/**/*.test.ts?(x)',
    '**/?(*.)+(spec|test).ts?(x)',
  ],

  transformIgnorePatterns: [
    'node_modules/(?!(react-native' +
      '|@react-native' +
      '|@reduxjs/toolkit' +   // 👈 REQUIRED
      '|react-redux' +
      ')/)',
  ],

  setupFilesAfterEnv: [
    '@testing-library/jest-native/extend-expect',
  ],
};
