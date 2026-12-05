import React from 'react';
import { HeroAndBrandSections } from '../components/home/HeroAndBrandSections';
import { SignatureServicesSections } from '../components/home/SignatureServicesSections';
import { ExperienceAndConversionSections } from '../components/home/ExperienceAndConversionSections';

export function HomePage() {
  return (
    <main>
      <HeroAndBrandSections />
      <SignatureServicesSections />
      <ExperienceAndConversionSections />
    </main>
  );
}
