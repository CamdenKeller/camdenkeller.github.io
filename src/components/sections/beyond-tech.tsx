'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

import BviGreenhouse from '/public/images/beyond_tech/bvi_greenhouse.jpeg';
import MachuPicchu from '/public/images/beyond_tech/machu_picchu.jpg';
import Lifeguarding from '/public/images/beyond_tech/lifeguarding.jpg';
import Guitar from '/public/images/beyond_tech/guitar.jpg';
import FamilyBand from '/public/images/beyond_tech/family_band.jpg';
import Trebuchet from '/public/images/beyond_tech/trebuchet.jpg';

import SectionHeader from '@/components/data-display/section-header';
import Container from '@/components/layout/container';
import Typography from '@/components/general/typography';
import Link from '@/components/navigation/link';

const images = [
  { src: Guitar, alt: 'Guitar' },
  { src: Trebuchet, alt: 'Trebuchet' },
  { src: BviGreenhouse, alt: 'BVI Greenhouse Project' },
  { src: Lifeguarding, alt: 'Lifeguarding' },
  { src: MachuPicchu, alt: 'Machu Picchu' },
  { src: FamilyBand, alt: 'Family Band' },
];

const timelineData = [
  {
    year: '2026',
    title: 'Engineer',
    description: 'Brought medieval siege engineering to life by building a trebuchet to hurl flaming pumpkins through the air',
  },
  {
    year: '2025',
    title: 'Athlete',
    description: "Led the Cornell Men's Club Water Polo team as captain and received NY State MVP honors for the previous season",
  },
  {
    year: '2024',
    title: 'Author',
    description: 'Published "Surf\'s Down", an op-ed on stormwater pollution, read by 51,000 weekly readers',
  },
  {
    year: '2023',
    title: 'Musician',
    description: 'Wrote, produced, and marketed "Statements of Intent", a full-length music album with 1,000+ streams',
  },
  {
    year: '2022',
    title: 'Global Scholar',
    description: 'Collaborated on sustainability initiatives while immersed in Costa Rican culture and Spanish language',
  },
  {
    year: '2021',
    title: 'Volunteer',
    description: 'Supported marine restoration, field research, and hurricane relief efforts in the British Virgin Islands',
  }
];

const whatShapesMe = [
  {
    label: 'Caregiver',
    dotClassName: 'bg-blue-500',
    text: "Supporting my neurodivergent brother's growth",
  },
  {
    label: 'World Traveler',
    dotClassName: 'bg-emerald-500',
    text: 'Visited 77 countries across all 7 continents',
  },
  {
    label: 'Wave Chaser',
    dotClassName: 'bg-cyan-500',
    text: 'Swimmer, surfer, lifeguard, water polo player',
  },
];

const AboutMeSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const renderText = (text: string) => {
    if (text.includes("Surf's Down")) {
      const parts = text.split("Surf's Down");
      return (
        <>
          {parts[0]}<Link
            noCustomization
            externalLink
            withUnderline
            href="https://www.sunnews.org/surfs-down/"
          >
            {"Surf's Down"}
          </Link>{parts[1]}
        </>
      );
    }
    if (text.includes('Statements of Intent')) {
      const parts = text.split('Statements of Intent');
      return (
        <>
          {parts[0]}<Link
            noCustomization
            externalLink
            withUnderline
            href="https://open.spotify.com/album/6MFnjGqnRXGBAgvNnrrv6r"
          >
            Statements of Intent
          </Link>{parts[1]}
        </>
      );
    }
    return text;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 7000); 

    return () => clearInterval(interval);
  }, [currentImageIndex]);

  const nextImageIndex = (currentImageIndex + 1) % images.length;

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <Container id="beyond">
      <SectionHeader label="Beyond Tech" />
      <div className="flex w-full flex-col gap-12 md:flex-row md:items-start md:justify-between">
        {/* Left: Carousel only */}
        <div className="flex flex-col items-center md:w-1/2 md:items-end md:pr-8 gap-8">
          {/* Image Carousel */}
          <div 
            className="relative h-[380px] w-[320px] md:h-[460px] md:w-[380px] lg:h-[520px] lg:w-[440px]"
          >
            
            {images.map((image, index) => (
              <Image
                key={index}
                src={image.src}
                alt={image.alt}
                className={`absolute z-10 h-[360px] w-[280px] border-8 border-gray-50 max-md:left-5 md:right-0 md:top-0 md:h-[420px] md:w-[340px] lg:h-[480px] lg:w-[400px] transition-opacity duration-[2000ms] ease-in-out ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                style={{ objectFit: 'cover' }}
              />
            ))}
            {images.map((image, index) => (
              <Image
                key={index}
                src={image.src}
                alt={image.alt}
                className={`absolute h-[360px] w-[320px] border-8 border-transparent max-md:top-5 md:bottom-0 md:left-0 md:h-[420px] md:w-[340px] lg:h-[480px] lg:w-[400px] transition-opacity duration-[2000ms] ease-in-out cursor-pointer ${
                  index === nextImageIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                style={{ objectFit: 'cover' }}
                onClick={() => handleImageClick(index)}
              />
            ))}
          </div>
          
        </div>

        {/* Right: What Shapes Me + Timeline */}
        <div className="flex max-w-xl flex-col gap-4 md:w-1/2">
          {/* What Shapes Me */}
          <div className="w-full flex flex-col gap-3">
            <Typography variant="h3" className="mb-1">What Shapes Me</Typography>

            <div className="rounded-xl bg-gray-50 dark:bg-gray-100 shadow-md dark:shadow-2xl divide-y divide-gray-200/60">
              {whatShapesMe.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-5 py-3"
                >
                  <div className="flex items-center gap-2.5 sm:w-36 md:w-40 shrink-0">
                    <span className={`h-2 w-2 rounded-full shrink-0 ${item.dotClassName}`} />
                    <Typography className="text-base md:text-[17px] font-bold text-gray-900 dark:text-white">
                      {item.label}
                    </Typography>
                  </div>
                  <Typography className="text-base text-gray-600 dark:text-white leading-snug">
                    {item.text}
                  </Typography>
                </div>
              ))}
            </div>
          </div>
          {/* Timeline */}
          <Typography variant="h3" className="mt-4 mb-1">Personal Milestones</Typography>
          <div className="relative">
            {/* Timeline items */}
            <div className="space-y-12">
              {timelineData.map((item, index) => {
                if (index >= 2 && !showAll) return null;
                return (
                  <div 
                    key={index} 
                    className="group relative transition-all duration-300"
                  >
                    {/* Timeline connector */}
                    {index < timelineData.length - 1 && (
                      <div className={`absolute left-6 top-12 bottom-0 w-px bg-gradient-to-b from-gray-400 to-transparent dark:from-gray-600 ${
                        index < 1 || (showAll && index < timelineData.length - 1) ? 'opacity-100' : 'opacity-0'
                      }`}></div>
                    )}
                    {/* Timeline card */}
                    <div className="relative flex items-start gap-6">
                      {/* Year badge */}
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-300 dark:bg-gray-300 text-gray-800 dark:text-gray-800 shadow-lg ring-4 ring-gray-50 dark:ring-gray-100 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                        <span className="text-sm font-bold">{item.year}</span>
                      </div>
                      {/* Content card */}
                      <div className="flex-1 rounded-xl bg-gray-50 dark:bg-gray-100 p-6 shadow-md dark:shadow-2xl transition-all duration-300 hover:shadow-lg">
                        <div className="space-y-3">
                          <div className="space-y-2">
                            <Typography variant="subtitle" className="font-bold text-gray-900 dark:text-white">
                              {item.title}
                            </Typography>
                            {Array.isArray(item.description) ? (
                              <ul className="flex list-disc flex-col gap-1 md:gap-1">
                                {item.description.map((bullet, bulletIndex) => (
                                  <Typography component="li" key={bulletIndex} className="text-gray-600 dark:text-white leading-relaxed">
                                    {renderText(bullet)}
                                  </Typography>
                                ))}
                              </ul>
                            ) : (
                              <Typography className="text-gray-600 dark:text-white leading-relaxed">
                                {renderText(item.description)}
                              </Typography>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {/* Show More / Show Less button outside mapping loop */}
              {timelineData.length > 2 && (
                <div className="flex justify-center mt-4">
                  <button
                    onClick={() => setShowAll((prev) => !prev)}
                    className="rounded-full bg-gray-300 hover:bg-gray-400 px-6 py-2 text-gray-800 font-medium shadow transition-colors duration-200"
                  >
                    {showAll ? 'Show Less' : 'Show More'}
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </Container>
  );
};

export default AboutMeSection;
