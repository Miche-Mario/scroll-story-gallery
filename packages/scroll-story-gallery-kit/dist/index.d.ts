/**
 * @launchwithmario/scroll-story-gallery-kit
 * Framework-agnostic premium scroll-driven story gallery animation kit
 *
 * @version 1.0.0
 * @license MIT
 */
export { setGlobalConfig, getGlobalConfig, mergeConfig, } from './core/config';
export { initGSAPKit, registerPlugins, arePluginsRegistered, } from './core/registry';
export { prefersReducedMotion, shouldReduceMotion, querySelector, querySelectorAll, } from './core/utils';
export { createScrollStoryGallery } from './animations/scrollStoryGallery';
export type { AnimationVariant, Theme, ScrollStoryGalleryConfig, ScrollStoryGalleryOptions, GSAPContext, } from './types';
//# sourceMappingURL=index.d.ts.map