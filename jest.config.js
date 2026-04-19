/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

/** @type {import('jest').Config} */
const config = {
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: "coverage",

  testEnvironment: "jsdom",

  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },

  // ✅ ADD THIS LINE (important for expect matchers auto-suggestion)
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
};

module.exports = config;
