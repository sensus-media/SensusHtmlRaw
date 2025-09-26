import './blocks';
import './elements';
import enGB from './snippet/en-GB.json';
import deDE from './snippet/de-DE.json';

const { Locale } = Shopware;

Locale.extend('en-GB', enGB);
Locale.extend('de-DE', deDE);
