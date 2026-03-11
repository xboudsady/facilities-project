/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  strategySidebar: [
    {
      type: 'category',
      label: 'Strategy',
      collapsible: false,
      items: [
        'strategy/vision',
        'strategy/principles',
        'strategy/gap-analysis',
        'strategy/fslt-ask',
      ],
    },
  ],
  programsSidebar: [
    {
      type: 'category',
      label: 'Programs',
      collapsible: false,
      items: [
        'programs/overview',
        'programs/icamp',
        'programs/renewal',
        'programs/fin',
        'programs/tenant-improvements',
        'programs/sep',
      ],
    },
  ],
  governanceSidebar: [
    {
      type: 'category',
      label: 'Governance',
      collapsible: false,
      items: [
        'governance/structure',
        'governance/steering-committee',
        'governance/working-party',
        'governance/annual-agenda',
        'governance/standards',
      ],
    },
  ],
  operationsSidebar: [
    {
      type: 'category',
      label: 'Maintenance & Operations',
      collapsible: false,
      items: [
        'operations/overview',
        'operations/building-engineers',
        'operations/skilled-trades',
        'operations/building-controls',
        'operations/fire-life-safety',
        'operations/access-control',
        'operations/custodial',
        'operations/landscape-pest',
        'operations/elevator',
        'operations/utilities',
      ],
    },
  ],
  technologySidebar: [
    {
      type: 'category',
      label: 'Technology',
      collapsible: false,
      items: [
        'technology/stack',
        'technology/maximo-mas9',
        'technology/tririga-mref',
        'technology/icamp-tableau',
        'technology/integrations',
      ],
    },
  ],
  resourcesSidebar: [
    {
      type: 'category',
      label: 'Resources',
      collapsible: false,
      items: [
        'resources/downloads',
        'resources/glossary',
        'resources/contacts',
      ],
    },
  ],
};

module.exports = sidebars;
