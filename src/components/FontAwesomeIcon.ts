import { config } from '@fortawesome/fontawesome-svg-core';

// globals.css loads the icons in the base layer; don't inject unlayered CSS on hydration.
config.autoAddCss = false;

export { FontAwesomeIcon as default } from '@fortawesome/react-fontawesome';
