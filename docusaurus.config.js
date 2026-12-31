// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// GitHub Pages deploy target (user site served at https://msankar17.github.io/).
const GITHUB_USER = 'msankar17';
const REPO_NAME = 'msankar17.github.io';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Data & AI Engineering Knowledge Base',
  tagline: 'Notes and field guides from 20+ years building data platforms',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: `https://${GITHUB_USER}.github.io`,
  // User/organization GitHub Pages repos (<user>.github.io) are served from the root path.
  baseUrl: '/',

  // GitHub pages deployment config (deployed via .github/workflows/deploy.yml on push to main).
  organizationName: GITHUB_USER,
  projectName: REPO_NAME,
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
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
          routeBasePath: 'docs',
        },
        blog: {
          routeBasePath: 'blog',
          blogTitle: 'Field Notes',
          blogDescription: 'Periodic write-ups and thinking on data engineering, cloud architecture, and leading data teams.',
          postsPerPage: 10,
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 10,
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'ai',
        path: 'ai-docs',
        routeBasePath: 'ai',
        sidebarPath: './sidebarsAi.js',
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Sankar Sundaram',
        logo: {
          alt: 'Site logo',
          src: 'img/logo.svg',
        },
        items: [
          {to: '/', label: 'About', position: 'left'},
          {
            type: 'docSidebar',
            sidebarId: 'knowledgeBaseSidebar',
            position: 'left',
            label: 'Data Engineering',
          },
          {
            type: 'docSidebar',
            docsPluginId: 'ai',
            sidebarId: 'aiKnowledgeSidebar',
            position: 'left',
            label: 'AI Engineering',
          },
          {to: '/blog', label: 'Field Notes', position: 'left'},
          {
            href: 'https://www.linkedin.com/in/sankar-sundaram-2028103b/',
            label: 'LinkedIn',
            position: 'right',
          },
          {
            href: `https://github.com/${GITHUB_USER}`,
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Site',
            items: [
              {label: 'About', to: '/'},
              {label: 'Data Engineering', to: '/docs/foundations/pipeline-overview'},
              {label: 'AI Engineering', to: '/ai/foundations/ai-layers'},
              {label: 'Field Notes (Blog)', to: '/blog'},
            ],
          },
          {
            title: 'Connect',
            items: [
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/sankar-sundaram-2028103b/',
              },
              {
                label: 'GitHub',
                href: `https://github.com/${GITHUB_USER}`,
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Sankar Sundaram. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
