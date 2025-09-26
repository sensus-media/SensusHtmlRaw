import './component';
import './config';

const { Service } = Shopware;

Service('cmsService').registerCmsElement({
    name: 'sensus-html-raw',
    label: 'sw-cms.elements.sensusHtmlRaw.label',
    component: 'sw-cms-el-sensus-html-raw',
    configComponent: 'sw-cms-el-config-sensus-html-raw',
    previewComponent: 'sw-cms-el-preview-html',
    defaultConfig: {
        html: {
            source: 'static',
            value: ''
        },
        javaScript: {
            source: 'static',
            value: ''
        }
    },
});
