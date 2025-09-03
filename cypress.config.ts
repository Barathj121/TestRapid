import { defineConfig } from 'cypress';
import reporter from 'cypress-mochawesome-reporter/plugin';
import { unlink } from 'node:fs/promises';
import { configureCypress } from '@gbu/rapid-webpack';
import webpack from 'webpack';
import './cypress/libs/jetconfig';
import webpackConfig from '@oracle/oraclejet-tooling/lib/webpack/webpack.development';
import path from 'path';
import { commonCyConfigurations, commonCyCTConfigurations, commonCyEndToEndConfigurations } from '@gbu/rapid-cypress-preset';
import oracleJetPackageJson from './node_modules/@oracle/oraclejet/package.json';
import spectraPackageJson from './node_modules/@gbu/rapid-jet/exchange_components/oj-sp/component.json';

const spectraVersion = JSON.stringify(spectraPackageJson.version);
const jetVersion = JSON.stringify(oracleJetPackageJson.version);

configureCypress(webpackConfig, webpack, { jetVersion, spectraVersion });

webpackConfig.resolveLoader.modules = [
  path.resolve(__dirname, './node_modules'),
  path.resolve(__dirname, './node_modules/@oracle/oraclejet/dist/webpack-tools/loaders'),
];
webpackConfig.resolve.modules = [
  path.resolve(__dirname, './node_modules'),
  path.resolve(__dirname, './node_modules/@gbu/rapid-jet/exchange_components'),
];

export default defineConfig({
  ...commonCyConfigurations,
  e2e: {
    ...commonCyEndToEndConfigurations,
    reporter: './node_modules/cypress-mochawesome-reporter',
    /**
     * Allows you to tap into, modify, or extend the internal behavior of Cypress using the on and config arguments
     *
     * @param on `on` is used to hook into various events Cypress emits
     */
    setupNodeEvents(on) {
      on('task', {
        /**
         * Logs a message to the same console as reporter
         *
         * @param message - message to show in the console
         * @returns null
         */
        log(message) {
          console.log(message);
          return null;
        },
      });
      on('after:spec', (_spec: Cypress.Spec, results: CypressCommandLine.RunResult) => {
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        if (results.stats.failures === 0 && results.video) {
          return unlink(results.video);
        }
      });
      reporter(on);
    },
    baseUrl: 'http://127.0.0.1:8000',
  },
  component: {
    devServer: {
      framework: 'react',
      bundler: 'webpack',
      webpackConfig,
    },
    hosts: { localhost: '127.0.0.1' },
    ...commonCyCTConfigurations,
    reporter: './node_modules/cypress-mochawesome-reporter',
    /**
     * Allows you to tap into, modify, or extend the internal behavior of Cypress using the on and config arguments
     *
     * @param on `on` is used to hook into various events Cypress emits
     */
    setupNodeEvents(on) {
      on('task', {
        /**
         * Logs a message to the same console as reporter
         *
         * @param message - message to show in the console
         * @returns null
         */
        log(message) {
          console.log(message);
          return null;
        },
      });
      on('after:spec', (_spec, results) => {
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        if (results && results.stats.failures === 0 && results.video) {
          return unlink(results.video);
        }
      });
      reporter(on);
    },
  },
});
