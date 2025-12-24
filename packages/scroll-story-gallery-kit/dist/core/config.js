/**
 * Default configuration for Scroll Story Gallery Kit
 */
export const defaultConfig = {
    variant: 'clean',
    theme: 'dark',
    reducedMotion: false,
    debug: false,
};
/**
 * Global configuration state
 */
let globalConfig = { ...defaultConfig };
/**
 * Set global configuration
 */
export function setGlobalConfig(config) {
    globalConfig = { ...globalConfig, ...config };
    if (globalConfig.debug) {
        console.log('[Scroll Story Gallery Kit] Config updated:', globalConfig);
    }
}
/**
 * Get current global configuration
 */
export function getGlobalConfig() {
    return { ...globalConfig };
}
/**
 * Merge global config with local options
 */
export function mergeConfig(options) {
    return { ...globalConfig, ...options };
}
