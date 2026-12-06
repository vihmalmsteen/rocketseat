import type { Config } from 'jest';

const config: Config = {
  bail: true,                      /*stop running tests after the first failure*/
  preset: 'ts-jest',               /*use the ts-jest preset (typescript + jest)*/
  testEnvironment: 'node',         /*run tests in a Node.js environment*/
};

export default config;
