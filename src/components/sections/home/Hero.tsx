'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, Code, Zap } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Test Environment',
  subtitle: 'Simple testing environment for developers to preview and validate web components',
  description:
    'Build, test, and iterate on your components with confidence. Our minimal testing environment provides the essential tools you need without the complexity.',
  ctaText: 'Start Testing',
  ctaHref: '/test',
  secondaryCtaText: 'View Demo',
  secondaryCtaHref: '/demo',
  backgroundImage:
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=2025&auto=format&fit=crop',
  backgroundAlt: 'Abstract geometric pattern background',
  badge: 'Beta',
  features: ['Component Preview', 'Live Validation', 'Minimal Setup'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 2000);
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={config.backgroundImage}
          alt={config.backgroundAlt}
          fill
          className="object-cover opacity-10"
          data-editable-src="backgroundImage"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/80 to-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-8">
            <Badge
              variant="secondary"
              className="bg-accent text-accent-foreground px-4 py-2 text-sm font-medium"
            >
              <Code className="w-4 h-4 mr-2" />
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span
              data-editable="title"
              className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent"
            >
              {config.title}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {config.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 bg-card text-card-foreground px-4 py-2 rounded-lg border border-border"
              >
                <Zap className="w-4 h-4 text-primary" />
                <span data-editable={`features[${idx}]`} className="text-sm font-medium">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold group transition-all duration-200"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg font-semibold group transition-all duration-200"
            >
              <Play
                className={`w-5 h-5 mr-2 transition-transform ${isPlaying ? 'scale-110' : ''}`}
              />
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Visual Elements */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl rounded-full opacity-30" />
            <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-destructive rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>
              <div className="bg-muted/50 rounded-lg p-4 text-left">
                <code className="text-sm text-muted-foreground font-mono">
                  <span className="text-primary">const</span> testComponent = () =&gt; &#123;
                  <br />
                  &nbsp;&nbsp;<span className="text-accent">return</span>{' '}
                  <span className="text-secondary">&lt;div&gt;Hello World&lt;/div&gt;</span>
                  <br />
                  &#125;
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
