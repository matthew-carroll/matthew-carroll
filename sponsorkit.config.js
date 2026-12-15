import { defineConfig, tierPresets } from 'sponsorkit'

export default defineConfig({
  github: {
    login: 'matthew-carroll',
    type: 'user',
  },
  width: 800,
  formats: ['svg'],
  renderer: 'tiers',
  tiers: [
    {
      title: 'Past Sponsors',
      monthlyDollars: -1,
      preset: tierPresets.xs,
    },
    {
      title: 'Community Supporters',
      preset: tierPresets.base,
    },
    {
      title: 'Backers',
      monthlyDollars: 25,
      preset: tierPresets.medium,
    },
    {
      title: 'Startup Sponsors',
      monthlyDollars: 150,
      preset: tierPresets.large,
    },
    {
      title: 'Corporate Sponsors',
      monthlyDollars: 500,
      preset: tierPresets.xl,
    },
  ],
  renders: [
    {
      name: 'sponsors-light',
      width: 800,
      formats: ['svg'],
      svgInlineCSS: `
        text { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
        .sponsorkit-tier-title { fill: #57606a; font-weight: 600; font-size: 16px; }
        .sponsorkit-name { fill: #1f2328; font-weight: 500; }
      `,
    },
    {
      name: 'sponsors-dark',
      width: 800,
      formats: ['svg'],
      svgInlineCSS: `
        text { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
        .sponsorkit-tier-title { fill: #8b949e; font-weight: 600; font-size: 16px; }
        .sponsorkit-name { fill: #e6edf3; font-weight: 500; }
      `,
    },
  ],
})
