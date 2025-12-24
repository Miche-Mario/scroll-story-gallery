/**
 * Check if user prefers reduced motion
 */
export declare function prefersReducedMotion(): boolean;
/**
 * Should reduce motion based on config and user preference
 */
export declare function shouldReduceMotion(reducedMotion?: boolean): boolean;
/**
 * Safe querySelector
 */
export declare function querySelector<T extends Element = HTMLElement>(selector: string, parent?: Document | Element): T | null;
/**
 * Safe querySelectorAll
 */
export declare function querySelectorAll<T extends Element = HTMLElement>(selector: string, parent?: Document | Element): T[];
//# sourceMappingURL=utils.d.ts.map