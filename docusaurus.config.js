/// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Credsys',
  tagline: 'Where Lending Meets Innovation',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://Inshira-Shakeel.github.io', // GitHub Pages URL
  baseUrl: '/Credsys-WebRepo/', // repo name
  organizationName: 'Inshira-Shakeel', // GitHub username
  projectName: '/Credsys-WebRepo/', // repo name
  deploymentBranch: 'gh-pages', // branch where site will be deployed

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl:
            'https://github.com/Inshira-Shakeel/credsys-docs/edit/main/', // edit link for GitHub
        },

        // Blog completely removed
        blog: false,

        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      logo: {
        alt: 'Credsys Logo',
        src: 'img/file.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'About Product',
        },
        {
          href: 'https://github.com/Inshira-Shakeel/credsys-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'About Product',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/docusaurus',
            },
            {
              label: 'Discord',
              href: 'https://discordapp.com/invite/docusaurus',
            },
            {
              label: 'X',
              href: 'https://x.com/docusaurus',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Inshira-Shakeel/credsys-docs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Credsys. Built with Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;

