const config = require('@oracle/oraclejet-tooling/lib/config');
const fs = require('fs-extra');
const CONSTANTS = require('@oracle/oraclejet-tooling/lib/constants');
const path = require('path');

/**
 * Loads the ojconfig file and returns a json.
 * see: ALPS-6770
 *
 * @returns {object} oracle jet configuration
 */
function _readConfigJson() {
  const configPath = path.join(process.cwd(), CONSTANTS.ORACLE_JET_CONFIG_JSON);
  const configJson = fs.existsSync(configPath) ? fs.readJsonSync(configPath) : {};
  return configJson;
}

const configJson = _readConfigJson();
config.set('_context', configJson.context);
