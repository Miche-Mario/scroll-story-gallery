import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mergeConfig } from '../core/config';
import { shouldReduceMotion, querySelector, querySelectorAll } from '../core/utils';
import { registerPlugins } from '../core/registry';
/**
 * Create scroll-driven story gallery animation
 */
export async function createScrollStoryGallery(containerOrSelector, options) {
    // Register plugins
    await registerPlugins();
    const config = mergeConfig(options);
    const container = typeof containerOrSelector === 'string'
        ? querySelector(containerOrSelector)
        : containerOrSelector;
    if (!container) {
        throw new Error(`Container not found: ${containerOrSelector}`);
    }
    const frameSelector = options?.frameSelector || '.frame';
    const progressBarSelector = options?.progressBarSelector || '.fill';
    const counterCurrentSelector = options?.counterCurrentSelector || '.counter .i';
    const counterTotalSelector = options?.counterTotalSelector || '.counter .n';
    const frames = querySelectorAll(frameSelector, container);
    const fill = querySelector(progressBarSelector, container);
    const iEl = querySelector(counterCurrentSelector, container);
    const nEl = querySelector(counterTotalSelector, container);
    if (!frames.length || !fill || !iEl || !nEl) {
        throw new Error('Required elements not found');
    }
    // Update total frames count
    if (nEl) {
        nEl.textContent = String(frames.length).padStart(2, '0');
    }
    // Initial state
    gsap.set(frames, { autoAlpha: 0, scale: 1.08, rotationY: 5, z: -100 });
    gsap.set(frames[0], { autoAlpha: 1, scale: 1, rotationY: 0, z: 0 });
    frames[0].classList.add('active');
    // Check for reduced motion
    if (shouldReduceMotion(config.reducedMotion)) {
        gsap.set(frames, {
            clearProps: 'all',
            opacity: 1,
            visibility: 'visible',
            position: 'relative',
        });
        if (config.debug) {
            console.log('[Scroll Story Gallery] Reduced motion mode enabled');
        }
        return {
            revert: () => { },
            kill: () => { },
        };
    }
    // Create main timeline with ScrollTrigger
    const scrollMultiplier = options?.scrollMultiplier || 120;
    const frameDuration = options?.frameDuration || 0.8;
    const frameEase = options?.frameEase || 'power3.out';
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: () => `+=${frames.length * scrollMultiplier}%`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            onUpdate: (self) => {
                const progress = parseFloat(self.progress.toFixed(4));
                // Update progress bar
                document.documentElement.style.setProperty('--p', String(progress));
                // Update counter
                const idx = Math.min(frames.length - 1, Math.floor(progress * frames.length));
                if (iEl) {
                    iEl.textContent = String(idx + 1).padStart(2, '0');
                }
                // Update active frame class
                frames.forEach((frame, i) => {
                    if (i === idx) {
                        frame.classList.add('active');
                    }
                    else {
                        frame.classList.remove('active');
                    }
                });
                // Callbacks
                options?.onProgress?.(progress);
                options?.onFrameChange?.(idx, frames.length);
            },
        },
    });
    // Create transitions between frames
    frames.forEach((frame, idx) => {
        if (idx === 0)
            return;
        const prev = frames[idx - 1];
        const timeOffset = idx * 1;
        const frameImg = frame.querySelector('img');
        const prevImg = prev.querySelector('img');
        // Fade in + scale + rotation 3D current frame
        tl.to(frame, {
            autoAlpha: 1,
            scale: 1,
            rotationY: 0,
            z: 0,
            duration: frameDuration,
            ease: frameEase,
        }, timeOffset);
        // Parallax image animation
        if (frameImg) {
            tl.to(frameImg, {
                scale: 1.05,
                duration: frameDuration,
                ease: 'power2.out',
            }, timeOffset);
        }
        // Fade out previous frame
        tl.to(prev, {
            autoAlpha: 0,
            scale: 0.92,
            rotationY: -5,
            z: -100,
            duration: frameDuration,
            ease: 'power3.in',
        }, timeOffset);
        // Zoom out previous image
        if (prevImg) {
            tl.to(prevImg, {
                scale: 0.9,
                duration: frameDuration,
                ease: 'power2.in',
            }, timeOffset);
        }
    });
    // Callback
    options?.onInit?.();
    if (config.debug) {
        console.log(`[Scroll Story Gallery] Initialized with ${frames.length} frames`);
    }
    // Return context for cleanup
    return {
        revert: () => {
            ScrollTrigger.getAll().forEach(st => st.kill());
            tl.kill();
        },
        kill: () => {
            ScrollTrigger.getAll().forEach(st => st.kill());
            tl.kill();
        },
    };
}
