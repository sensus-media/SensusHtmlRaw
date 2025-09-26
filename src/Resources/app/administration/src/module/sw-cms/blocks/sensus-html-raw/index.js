import './component';

const { Service } = Shopware;

Service('cmsService').registerCmsBlock({
    name: 'sensus-html-raw',
    label: 'sw-cms.blocks.sensusHtmlRaw.label',
    category: 'text',
    component: 'sw-cms-block-sensus-html-raw',
    previewComponent: 'sw-cms-preview-html',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed',
    },
    slots: {
        content: 'sensus-html-raw',
    },
});
