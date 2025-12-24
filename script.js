import { initGSAPKit, createScrollStoryGallery } from '@launchwithmario/scroll-story-gallery-kit';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', async () => {
  // Initialize GSAP plugins
  await initGSAPKit();

  // Get container element
  const container = document.querySelector('.story');
  
  if (!container) {
    console.error('Story container not found');
    return;
  }

  // Create scroll story gallery animation
  const gallery = await createScrollStoryGallery(container, {
    variant: 'clean',
    debug: false,
    scrollMultiplier: 120,
    frameDuration: 0.8,
    frameEase: 'power3.out',
    onInit: () => {
      console.log('Scroll Story Gallery initialized!');
    },
    onFrameChange: (frameIndex, totalFrames) => {
      console.log(`Frame ${frameIndex + 1}/${totalFrames}`);
    },
    onProgress: (progress) => {
      // Progress is handled automatically
    },
  });

  // Hero animations
  gsap.from('.hero-badge', {
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
    ease: 'back.out(1.7)',
  });

  gsap.from('.hero-title .line', {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.2,
    delay: 0.2,
    ease: 'power3.out',
  });

  gsap.from('.hero-subtitle', {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.6,
    ease: 'power3.out',
  });

  gsap.from('.feature', {
    opacity: 0,
    y: 20,
    scale: 0.9,
    duration: 0.8,
    stagger: 0.1,
    delay: 0.8,
    ease: 'back.out(1.7)',
  });

  gsap.from('.scroll-hint', {
    opacity: 0,
    y: 10,
    duration: 1,
    delay: 1.2,
    ease: 'power3.out',
  });

  // Outro animations
  gsap.from('.outro-title', {
    scrollTrigger: {
      trigger: '.outro',
      start: 'top 80%',
    },
    opacity: 0,
    y: 40,
    duration: 1,
    ease: 'power3.out',
  });

  gsap.from('.outro-subtitle', {
    scrollTrigger: {
      trigger: '.outro',
      start: 'top 80%',
    },
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.2,
    ease: 'power3.out',
  });

  gsap.from('.stat', {
    scrollTrigger: {
      trigger: '.outro-stats',
      start: 'top 80%',
    },
    opacity: 0,
    y: 30,
    scale: 0.9,
    duration: 0.8,
    stagger: 0.15,
    delay: 0.3,
    ease: 'back.out(1.7)',
  });

  gsap.from('.cta-button', {
    scrollTrigger: {
      trigger: '.outro-cta',
      start: 'top 80%',
    },
    opacity: 0,
    y: 20,
    scale: 0.95,
    duration: 0.8,
    stagger: 0.1,
    delay: 0.5,
    ease: 'back.out(1.7)',
  });

  gsap.from('.outro-credit', {
    scrollTrigger: {
      trigger: '.outro-credit',
      start: 'top 90%',
    },
    opacity: 0,
    duration: 1,
    delay: 0.7,
    ease: 'power3.out',
  });

  // Store gallery context for potential cleanup
  window.galleryContext = gallery;
});

