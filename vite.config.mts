import angular from '@analogjs/vite-plugin-angular';
import { defineConfig } from 'vite';

const compilation = process.env.COMPILATION === 'ngtsc' ? 'ngtsc' : 'ngp';

export default defineConfig(({ mode }) => ({
    root: 'src',
    build: { outDir: '../dist', emptyOutDir: true },
    resolve: { tsconfigPaths: true },
    plugins: [
        angular({
            tsconfig: new URL('./tsconfig.app.json', import.meta.url).pathname,
            compilation,
            typeChecker: 'tsrs',
            disableTypeChecking: false,
            fileReplacements:
                mode === 'production'
                    ? [{ replace: 'src/environments/environment.ts', with: 'src/environments/environment.prod.ts' }]
                    : [],
        }),
    ],
}));
