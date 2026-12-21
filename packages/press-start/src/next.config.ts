import withSvgr from '@newhighsco/next-plugin-svgr'
import type { NextConfig } from 'next'
import { extend, withPlugins } from 'next-compose-plugins'

const PLUGINS = [[withSvgr, { inlineImageLimit: -1 }]]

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

export const compose = (nextConfig: NextConfig = {}) =>
  withPlugins(PLUGINS, nextConfig)

const config = (nextConfig: NextConfig = {}, plugins = []) =>
  extend(compose(base)).withPlugins(plugins, nextConfig)

export default config
