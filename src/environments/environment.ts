import { Environment } from '@abp/ng.core';

const baseUrl = 'http://localhost:4200';

export const environment = {
  production: false,
  application: {
    baseUrl,
    name: 'LeaveFlow',
    logoUrl: 'assets/images/logo.svg',
  },
  oAuthConfig: {
    issuer: 'https://localhost:44355/',
    redirectUri: baseUrl,
    clientId: 'LeaveFlow_App',
    responseType: 'code',
    scope: 'offline_access LeaveFlow',
    requireHttps: true,
  },
  apis: {
    default: {
      url: 'https://localhost:44355',
      rootNamespace: 'LeaveFlow',
    },
  },
} as Environment;
