import { AcmeEnv } from '@acme/env';

export const environment: AcmeEnv & { production: boolean } = {
    production: true,
    apiUrl: window.__env.apiUrl,
};
