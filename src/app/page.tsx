'use client';

import { useState, useEffect } from 'react';
import SmoothScroll from '@/components/ui/SmoothScroll';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Scene1Hero from '@/components/scenes/Scene1Hero';
import Scene2Transition from '@/components/scenes/Scene2Transition';
import Scene3HorizontalFlow from '@/components/scenes/Scene3HorizontalFlow';
import Scene4Parallax from '@/components/scenes/Scene4Parallax';
import Scene5ColorTransform from '@/components/scenes/Scene5ColorTransform';
import Scene6ScaleFocus from '@/components/scenes/Scene6ScaleFocus';
import Scene7EditorialGrid from '@/components/scenes/Scene7EditorialGrid';
import Scene8CTA from '@/components/scenes/Scene8CTA';
import Scene9Instagram from '@/components/scenes/Scene9Instagram';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Prevent hydration mismatch by not rendering until mounted
  if (!isMounted) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-champagne-beige">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-text-primary tracking-widest mb-4">
            MANSUKH JEWELS
          </h1>
          <p className="text-sm uppercase tracking-[0.3em] text-text-secondary">
            Timeless Elegance
          </p>
        </div>
      </div>
    );
  }

  return (
    <SmoothScroll>
      <div className="relative">
        {/* Fixed Navigation */}
        <Navigation />

        {/* Scroll Content */}
        <main className="relative">
          {/* Scene 1: Hero Entry */}
          <Scene1Hero />

          {/* Scene 2: Transition */}
          <Scene2Transition />

          {/* Scene 3: Horizontal Flow */}
          <Scene3HorizontalFlow />

          {/* Scene 4: Parallax Layers */}
          <Scene4Parallax />

          {/* Scene 5: Color Transformation */}
          <Scene5ColorTransform />

          {/* Scene 6: Scale Focus */}
          <Scene6ScaleFocus />

          {/* Scene 7: Editorial Grid */}
          <Scene7EditorialGrid />

          {/* Scene 8: Final CTA */}
          <Scene8CTA />

          {/* Scene 9: Instagram Feed */}
          <Scene9Instagram />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
