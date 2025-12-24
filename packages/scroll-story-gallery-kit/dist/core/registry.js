import gsap from 'gsap';
/**
 * Plugin registry to avoid duplicate registrations
 */
const registeredPlugins = new Set();
/**
 * Register GSAP plugins (lazy loaded to reduce bundle size)
 */
export async function registerPlugins() {
    if (registeredPlugins.has('core')) {
        return; // Already registered
    }
    try {
        // Dynamic imports for tree-shaking
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);
        registeredPlugins.add('core');
        registeredPlugins.add('ScrollTrigger');
    }
    catch (error) {
        console.warn('[Scroll Story Gallery Kit] Failed to register plugins:', error);
    }
}
/**
 * Check if plugins are registered
 */
export function arePluginsRegistered() {
    return registeredPlugins.has('core');
}
/**
 * Initialize GSAP Kit
 */
export async function initGSAPKit() {
    await registerPlugins();
    // Set GSAP defaults
    gsap.defaults({
        ease: 'power2.out',
        duration: 1,
    });
}
