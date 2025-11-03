import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    turbopack: {
    rules: {
      '*.component.svg': [
        {
          loaders: ['@svgr/webpack'],
          as: '*.js',
          /*
            Error:
                ⚠ Invalid next.config.ts options detected:
                ⚠     Unrecognized key(s) in object: 'options' at "turbopack.rules.*.component.svg[0]"
                ⚠ See more info here: https://nextjs.org/docs/messages/invalid-next-config

            Why shouldn't it be there:
                https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack#configuring-webpack-loaders
                node_modules/next/dist/server/config-shared.d.ts
                options?: TurbopackLoaderOptions | undefined
          */
          options: {
            svgo: false,
          },
        },
      ],
    },
  },
};

export default nextConfig;