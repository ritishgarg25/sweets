module.exports = {
  testDir: 'tests',
  timeout: 30000,
  expect: {
    toMatchSnapshot: { maxDiffPixelRatio: 0.1 },
  },
  reporter: 'list',
  use: {
    headless: true,
  },
  webServer: {
    command: 'npm run start',
    port: 3000,
    timeout: 120 * 1000,
    reuseExistingServer: !process.env.CI,
  },
};