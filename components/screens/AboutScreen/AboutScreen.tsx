'use client';

import AboutImg from '@/assets/img/aboutImage.png';
import { CalendarIcon, MoveIcon } from '@/assets/svg';
import GradientText from '@/components/GradientText';
import { Button } from '@/components/ui/button';
import { TracingBeam } from '@/components/ui/tracing-beam';
import { contactsData } from '@/lib/mok/contacts.config';
import { experienceData, StudyingData } from '@/lib/mok/expiriece.config';
import Image from 'next/image';
import Link from 'next/link';

export const AboutScreen = () => {
  return (
    <TracingBeam className="md:px-2 px-8 py-4 max-w-frame">
      <div className="relative">
        <div className="fixed top-8 md:top-64 tablet:top-24 left-1/5 md:left-1/3 tablet:left-1/2  flex items-center justify-center">
          <div className=" w-dvw md:w-[80dvw]  tablet:w-[min(50dvw,1300px)]  aspect-5/3 flex-1 relative">
            <div className="absolute inset-0 bg-radial  from-background/50 via-70% via-background to-background z-2" />
            <Image fill src={AboutImg} alt="office" />
          </div>
        </div>
        <h1 className="text-5xl font-bold relative z-2">Mikhuta Pavel</h1>
        <p className="text-3xl font-semibold mt-4 relative z-2">
          Full-Stack & Mobile JavaScript Developer
        </p>
        <p className="text-2xl font-semibold mt-2 relative z-2">Based in the Republic of Belarus</p>
        <div className="relative z-2 mt-8">
          <div className="flex flex-col  min-[1180px]:flex-row items-start min-[1180px]:items-center justify-start gap-6">
            <GradientText>
              <p className="text-3xl font-semibold text-nowrap">Contact me:</p>
            </GradientText>
            <div className="grid grid-cols-7 gap-8 max-[1680px]:grid-cols-4 max-[880px]:grid-cols-2">
              {contactsData.map((item, ind) => (
                <Link key={ind} href={item.link} target="blank">
                  <Button>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 flex items-center justify-center overflow-hidden">
                        {item.icon}
                      </div>
                      {item.label}
                    </div>
                  </Button>
                </Link>
              ))}
            </div>
          </div>

          <GradientText>
            <p className="text-3xl mt-12 mb-6 font-semibold text-nowrap">Courses</p>
          </GradientText>
          <div className="flex flex-col tablet:flex-row tablet:items-center gap-24  p-4 ">
            {StudyingData.map((item, ind) => (
              <div key={ind}>
                <p className="text-2xl font-semibold">{item.title} </p>
                <p className="text-xl opacity-70">{item.date}</p>
                <Image
                  src={item.image}
                  width={400}
                  height={300}
                  alt="certificate"
                  className="w-120 h-auto aspect-12/7 mt-4 mx-3 md:mx-8 tablet:mx-0"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-2">
          <GradientText>
            <p className="text-3xl mt-12 mb-6 font-semibold text-nowrap">Career</p>
          </GradientText>
          {experienceData.map((item, ind) => (
            <div key={ind} className="p-4 text-xl">
              <p className="font-semibold">{item.title}</p>
              <p className="font-semibold text-2xl opacity-70">{item.company}</p>
              <p className="flex items-center gap-2">
                <CalendarIcon className="w-6 h-6" />
                {item.date}
              </p>
              {ind < experienceData.length - 1 && (
                <div className="w-px h-16 bg-white/50 mt-6 ml-8 " />
              )}
            </div>
          ))}
        </div>
      </div>
    </TracingBeam>
  );
};
