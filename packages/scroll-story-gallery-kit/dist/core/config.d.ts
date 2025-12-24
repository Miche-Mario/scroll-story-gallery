import type { ScrollStoryGalleryConfig } from '../types';
/**
 * Default configuration for Scroll Story Gallery Kit
 */
export declare const defaultConfig: Required<ScrollStoryGalleryConfig>;
/**
 * Set global configuration
 */
export declare function setGlobalConfig(config: Partial<ScrollStoryGalleryConfig>): void;
/**
 * Get current global configuration
 */
export declare function getGlobalConfig(): Required<ScrollStoryGalleryConfig>;
/**
 * Merge global config with local options
 */
export declare function mergeConfig<T extends ScrollStoryGalleryConfig>(options?: Partial<T>): Required<ScrollStoryGalleryConfig> & T;
//# sourceMappingURL=config.d.ts.map