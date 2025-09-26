import template from './sw-cms-el-sensus-html-raw.html.twig';
import './sw-cms-el-sensus-html-raw.scss';

const { Component, Mixin } = Shopware;

Component.register('sw-cms-el-sensus-html-raw', {
    template,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    data() {
        return {
            editorConfig: {
                highlightActiveLine: false,
                cursorStyle: 'slim',
                highlightGutterLine: false,
                showFoldWidgets: false,
            },
        };
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('sensus-html-raw');
        },
    },
});
