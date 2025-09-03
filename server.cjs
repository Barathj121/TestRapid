const { join } = require('path');

const { setupServer, configureRouting, startServer } = require('@gbu/rapid-server');

const host = process.env.GBU_RAPID_SERVER_HOST ?? 'localhost';
const redirectHost = process.env.GBU_RAPID_SERVER_REDIRECT_HOST ?? host;
const httpsPort = process.env.GBU_RAPID_SERVER_HTTPS_PORT ?? '8001';
const redirectPort = process.env.GBU_RAPID_SERVER_HTTP_REDIRECT_PORT ?? httpsPort;
const httpPort = process.env.GBU_RAPID_SERVER_HTTP_PORT ?? '8000';
const redirectHttpsPort = process.env.GBU_RAPID_SERVER_HTTPS_REDIRECT_PORT ?? httpPort;
const redirect = !!process.env.GBU_RAPID_SERVER_REDIRECT;
const redirectHttps = !!process.env.GBU_RAPID_SERVER_REDIRECT_HTTPS;
const sslKey = process.env.GBU_RAPID_SERVER_SSL_KEY
const sslCert = process.env.GBU_RAPID_SERVER_SSL_CERT

const relativePath = join(__dirname, 'web');

const init = async () => {
  const { http, https } = await setupServer({ httpsPort, httpPort, host, relativePath, sslKey, sslCert });
  await configureRouting({ http, https, redirect, redirectHost, redirectPort, redirectHttps, redirectHttpsPort });
  await startServer({ http, https });
};

init();
