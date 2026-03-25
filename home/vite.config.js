import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import checker from "vite-plugin-checker";

import pkg from "./package.json";

export default defineConfig(({ mode }) => {
  // Load env file based on `mode`
  const env = loadEnv(mode, process.cwd());

  return {
    base: env.VITE_BASE_URL || "/",
    plugins: [
      react(),
      tailwindcss(),
      checker({
        eslint: {
          // This is the lint command that runs on your source files
          lintCommand: 'eslint "./src/**/*.{js,jsx,ts,tsx}"',
          useFlatConfig: true,
        },
      }),
    ],
    define: {
      __PKG_NAME__: `"${pkg.name}"`,
      __PKG_VERSION__: `"${pkg.version}"`,
      __OFFICE_CODE__: `"${env.VITE_OFFICE_CODE}"`
    },
    // server: {
    //   cors: false,
    //   proxy: {
    //     "^/cwms-data": {
    //       target: `"${env.VITE_CDA_API}"`,
    //       changeOrigin: true,
    //       secure: false,
    //     },
    //     "^/auth": {
    //       target: `"${env.VITE_AUTH_HOST}"`,
    //       changeOrigin: true,
    //       secure: false,
    //     },
    //   },
    // },
  };
});
