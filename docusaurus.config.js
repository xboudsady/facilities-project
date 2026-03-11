// @ts-check
const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'UCSF Facilities Services',
  tagline: 'Asset Management Integration Initiative',
  favicon: 'img/favicon.ico',

  url: 'https://your-site.netlify.app',   // ← update with your Netlify URL
  baseUrl: '/',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'UCSF Facilities Services',
        logo: {
          alt: 'UCSF Facilities Services',
          src: 'img/logo.svg',
        },
        items: [
          { to: '/strategy/vision',       label: 'Strategy',    position: 'left' },
          { to: '/programs/overview',     label: 'Programs',    position: 'left' },
          { to: '/governance/structure',  label: 'Governance',  position: 'left' },
          { to: '/operations/overview',   label: 'Operations',  position: 'left' },
          { to: '/technology/stack',      label: 'Technology',  position: 'left' },
          { to: '/resources/downloads',   label: 'Resources',   position: 'left' },
        ],
      },
      footer: {
        style: 'dark',
        copyright: `UCSF Facilities Services · Asset Management Integration Initiative · ${new Date().getFullYear()}`,
      },
      prism: {
        theme: themes.github,
        darkTheme: themes.dracula,
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      mermaid: {
        theme: { light: 'neutral', dark: 'dark' },
      },
    }),
};

module.exports = config;
