/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion() {
    if (typeof window === 'undefined')
        return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
/**
 * Should reduce motion based on config and user preference
 */
export function shouldReduceMotion(reducedMotion) {
    if (reducedMotion !== undefined)
        return reducedMotion;
    return prefersReducedMotion();
}
/**
 * Safe querySelector
 */
export function querySelector(selector, parent = document) {
    return parent.querySelector(selector);
}
/**
 * Safe querySelectorAll
 */
export function querySelectorAll(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
}
