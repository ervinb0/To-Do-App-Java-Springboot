/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
const config = {
  _comment:
    "This config was generated using 'stryker init'. Please take a look at: https://stryker-mutator.io/docs/stryker-js/configuration/ for more information.",
  packageManager: "npm",
  reporters: ["html", "clear-text", "progress"],
  testRunner: "jest",
  coverageAnalysis: "perTest",
  jest: {
    configFile: 'jest.config.js', // make sure this matches your actual Jest config
  },
  mutate: ['src/**/*.ts?(x)', '!src/**/*@(.test|.spec).ts?(x)'],
};
export default config;
