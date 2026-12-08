import { AcmeEnv } from '@acme/env';

export const environment: AcmeEnv & { production: boolean } = {
    production: false,
    apiUrl: 'http://localhost:3000',
};
