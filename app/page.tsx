'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SplashScreen from '@/components/SplashScreen';
import Onboarding from '@/components/Onboarding';
import { useStore } from '@/store/useStore';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const { onboardingCompleted, setOnboardingCompleted } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (showSplash) {
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  if (showSplash) {
    return <SplashScreen />;
  }

  if (!onboardingCompleted) {
    return <Onboarding onComplete={() => setOnboardingCompleted(true)} />;
  }

  router.push('/dashboard');
  return null;
}

