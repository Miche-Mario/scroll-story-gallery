/**
 * Animation style variant types
 */
export type AnimationVariant = 'clean' | 'bold' | 'cinematic';
/**
 * Theme types
 */
export type Theme = 'light' | 'dark';
/**
 * Base configuration for Scroll Story Gallery Kit
 */
export interface ScrollStoryGalleryConfig {
    /** Animation style variant */
    variant?: AnimationVariant;
    /** Color theme */
    theme?: Theme;
    /** Respect prefers-reduced-motion */
    reducedMotion?: boolean;
    /** Enable debug mode */
    debug?: boolean;
}
/**
 * Scroll Story Gallery options
 */
export interface ScrollStoryGalleryOptions extends ScrollStoryGalleryConfig {
    /** Selector for the story container */
    containerSelector?: string;
    /** Selector for frame elements */
    frameSelector?: string;
    /** Selector for progress bar fill element */
    progressBarSelector?: string;
    /** Selector for counter current number element */
    counterCurrentSelector?: string;
    /** Selector for counter total number element */
    counterTotalSelector?: string;
    /** Scroll distance multiplier (default: 120%) */
    scrollMultiplier?: number;
    /** Frame transition duration */
    frameDuration?: number;
    /** Frame transition ease */
    frameEase?: string;
    /** Enable premium animations (particles, cursor, etc.) */
    enablePremiumAnimations?: boolean;
    /** Callback when gallery is initialized */
    onInit?: () => void;
    /** Callback when frame changes */
    onFrameChange?: (frameIndex: number, totalFrames: number) => void;
    /** Callback when scroll progress updates */
    onProgress?: (progress: number) => void;
}
/**
 * GSAP Context type
 */
export interface GSAPContext {
    revert(): void;
    kill(): void;
    data?: Record<string, unknown>;
}
//# sourceMappingURL=index.d.ts.map