import withSvgr from '@newhighsco/next-plugin-svgr'
import type { NextConfig } from 'next'
import { extend, withPlugins } from 'next-compose-plugins'

export const base: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: { formats: ['image/avif', 'image/webp'] },
  i18n: { locales: ['en'], defaultLocale: 'en' },
  poweredByHeader: false,
  transpilePackages: ['@newhighsco/chipset', '@newhighsco/press-start'],
  webpack: config => {
    config.module.rules.push({
      test: /\.(txt|xml|woff(2)?)$/,
      use: 'file-loader'
    })

    return config
  }
}

export const plugins = [[withSvgr, { inlineImageLimit: -1 }]]

const composedConfig = withPlugins(plugins, base)

const config = (nextConfig: NextConfig = {}, plugins = []) =>
  extend(composedConfig).withPlugins(plugins, nextConfig)

export default config
