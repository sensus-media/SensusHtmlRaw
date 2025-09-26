import template from './sw-cms-el-config-sensus-html-raw.html.twig';
import './sw-cms-el-config-sensus-html-raw.scss';

const { Component, Mixin } = Shopware;

Component.register('sw-cms-el-config-sensus-html-raw', {
    template,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('sensus-html-raw');
        },

        onBlurHtml(value) {
            this.emitHtmlChanges(value);
        },

        onInputHtml(value) {
            this.emitHtmlChanges(value);
        },

        onBlurJavaScript(value) {
            this.emitJavaScriptChanges(value);
        },

        onInputJavaScript(value) {
            this.emitJavaScriptChanges(value);
        },

        emitHtmlChanges(value) {
            if (value !== this.element.config.html.value) {
                this.element.config.html.value = value;
                this.$emit('element-update', this.element);
            }
        },

        emitJavaScriptChanges(value) {
            if (value !== this.element.config.javaScript.value) {
                this.element.config.javaScript.value = value;
                this.$emit('element-update', this.element);
            }
        },
    },
});
