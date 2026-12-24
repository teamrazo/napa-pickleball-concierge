'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Wine, Compass, Car } from 'lucide-react';

const MESSAGES = [
  {
    desktop: "Napa and Sonoma Wine Country concierge services, tailored to your visit.",
    desktopCta: "Contact us for a free quote",
    mobile: "Wine Country concierge for your visit",
    icon: Compass,
    href: '/book',
  },
  {
    desktop: 'Wine tasting bookings, dinner reservations, and picnic options arranged for you.',
    desktopCta: "Explore wine tastings",
    mobile: 'Wine tasting and dinner bookings',
    icon: Wine,
    href: '/services/wine-tastings',
  },
  {
    desktop: 'Designated driver or luxury car service for your Wine Country days.',
    desktopCta: "Learn about car services",
    mobile: 'Designated driver and luxury car service',
    icon: Car,
    href: '/services/car-services',
  },
];

export function HelloBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % MESSAGES.length);
        setFading(false);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  const msg = MESSAGES[index];
  const Icon = msg.icon;

  return (
    <div
      className="w-full flex items-center justify-between gap-2 px-4 py-2.5 text-sm text-white"
      style={{ backgroundColor: '#6b2737' }}
    >
      <div className="flex-1 text-center">
        <Link
          href={msg.href}
          className={`transition-opacity duration-300 hover:underline inline-flex items-center gap-1.5 ${fading ? 'opacity-0' : 'opacity-100'}`}
        >
          <Icon className="inline size-4 shrink-0" />
          <span className="hidden sm:inline">{msg.desktop} <span className="underline underline-offset-2 ml-1">{msg.desktopCta}</span></span>
          <span className="sm:hidden">{msg.mobile}</span>
        </Link>
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label="Close announcement"
        className="shrink-0 rounded p-0.5 hover:bg-white/20 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
