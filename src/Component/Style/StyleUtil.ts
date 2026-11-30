import { StyleWebComponent } from "./Style";

const GEOSTYLER_STYLE_WEB_COMPONENT_TAG = 'geostyler-style-wc';

export function registerStyleWebComponent(
    registry: CustomElementRegistry | undefined = globalThis.customElements
): boolean {
    if (!registry) {
        return false;
    }

    if (registry.get(GEOSTYLER_STYLE_WEB_COMPONENT_TAG)) {
        return false;
    }

    registry.define(GEOSTYLER_STYLE_WEB_COMPONENT_TAG, StyleWebComponent);
    return true;
}