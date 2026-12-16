import LightingImg from '@/assets/img/lightiing_bg.png';
import MainPhoto from '@/assets/img/main_photo.png';
import NameImg from '@/assets/img/name.png';
import PhotoBg from '@/assets/img/photo_bg.png';
import GradientText from '@/components/GradientText';
import { contactsData } from '@/lib/mok/contacts.config';
import { technologiesData } from '@/lib/mok/technologies.config';
import { CodeXml, Folders, Rocket, Star } from 'lucide-react';
import Image from 'next/image';
import { Education } from './Education';
import { Experience } from './Experience';

export default function CVPage() {
  return (
    <>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      <main
        className={
          'relative flex items-stretch max-w-[210mm] p-4 pb-0 w-full h-full max-h-[297mm] mx-auto border overflow-hidden text-gray-50 border-gray-500/50'
        }
      >
        <aside className={'max-w-1/3 overflow-hidden relative z-10'}>
          <div className={'relative w-full aspect-9/11 overflow-hidden'}>
            <Image
              src={PhotoBg}
              alt="background"
              className={'absolute inset-0 w-full h-full object-cover'}
              width={300}
              height={260}
            />
            <Image
              src={MainPhoto}
              alt="logo"
              className={'absolute z-10 -right-4 bottom-6 scale-120 grayscale-10 brightness-110'}
              width={300}
              height={260}
            />
            <div
              className={
                'absolute bottom-0 w-full h-8 bg-linear-to-t from-[#070011] to-transparent  z-10 '
              }
            />
          </div>
          <div
            className={
              'relative -top-6 ml-8 z-20 flex items-center justify-center w-full bg-linear-105 rounded-lg from-gray-400 via-50% via-transparent to-transparent'
            }
          >
            <div
              className={
                'flex flex-col w-full h-full bg-linear-190 from-gray-900 via-70% via-gray-950/80 to-gray-950/0 m-px rounded-lg p-4 pb-32'
              }
            >
              <div>
                <p className={'text-lg font-medium'}>CONTACT</p>
                <div
                  className={'h-px rounded-full w-10 bg-linear-to-r from-[#a150b0] to-[#271cd0]'}
                />
              </div>
              <div className={'mt-4 '}>
                {contactsData.map((item, ind) => {
                  return (
                    <a
                      key={ind}
                      href={item.link}
                      className={
                        'text-gray-100 text-sm flex items-center gap-3 h-6 hover:text-[#7467C7] transition-colors duration-300'
                      }
                    >
                      <span className={'text-[#7467C7]'}>{item.icon}</span>
                      {item.value}
                    </a>
                  );
                })}
                <div
                  className={
                    'h-px bg-linear-to-r from-transparent via-gray-500 to-transparent  w-46 mt-4'
                  }
                ></div>
              </div>
              <div>
                <p className={'text-lg font-medium mt-6'}>TECH STACK</p>
                <div
                  className={
                    'h-px rounded-full w-10 bg-linear-to-r from-[#a150b0] to-[#271cd0] mb-4'
                  }
                />
                {technologiesData.map((section, index) => {
                  return (
                    <div key={index} className={'mt-2 flex items-start gap-4 text-cyan-600'}>
                      {section.icon}
                      <div className={'relative text-base text-cyan-100  tracking-wide'}>
                        <span className={'-mt-1 block'}>{section.title}</span>
                        <div
                          className={
                            'text-xs text-gray-300 text-shadow-none flex flex-wrap pr-8 gap-x-2 mt-2'
                          }
                        >
                          {section.items.map((i, idx) => (
                            <span key={idx}>{i.label},</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
        <section className={'flex flex-col gap-2'}>
          <div className={'flex px-4'}>
            <div className={'flex flex-col flex-3 w-full'}>
              <Image
                src={NameImg}
                alt="name"
                className={'w-full  h-auto'}
                width={800}
                height={260}
              />
              <div className={'flex items-center gap-4'}>
                <div
                  className={
                    'inline-flex items-centet bg-linear-to-br from-[#38bdf8] to-[#8b5cf6] rounded-full w-max'
                  }
                >
                  <CodeXml
                    className={'inline p-1 size-6 aspect-square rounded-full bg-background m-px'}
                    style={{
                      stroke: 'url(#icon-gradient)',
                    }}
                  />
                </div>
                <h1 className={'font-bold'}>FULL-STACK & MOBILE DEVELOPER </h1>
              </div>
              <p className={'text-xs relative text-cyan-100 tracking-wide'}>
                Full-stack developer with experience building scalable, high-performance web
                applications. Focused on writing clean, maintainable code and delivering smooth,
                user-friendly experiences. Enjoy working with modern technologies and solving
                complex technical challenges.{' '}
              </p>
            </div>
            <div className={'flex-2 flex-col'}>
              <div className={'flex items-center gap-4 justify-end'}>
                <GradientText className={'text-[9px]'}>AVAILABLE FOR</GradientText>
                <div className={'text-[9px] p-2 rounded-lg flex items-center gap-2 bg-gray-800/60'}>
                  REMOTE WORK <div className={'w-2 h-2 rounded-full bg-cyan-500'}></div>
                </div>
              </div>
              <div className={'pl-2'}>
                <div
                  className={
                    'flex items-center gap-2 px-2 py-3 bg-linear-to-br from-[#3C3361]/50 to-[#201847]/50 rounded-lg mt-4'
                  }
                >
                  <Rocket size={32} strokeWidth={1} style={{ stroke: 'url(#icon-gradient)' }} />
                  <div>
                    <GradientText className={''}>
                      <span className={'font-black text-3xl'}>4+</span>
                    </GradientText>
                    <p className={'text-xs text-gray-200'}>years of experience</p>
                  </div>
                </div>
                <div
                  className={
                    'flex items-center gap-2 px-2 py-3 bg-linear-to-br from-[#3C3361]/50 to-[#201847]/50 rounded-lg mt-4'
                  }
                >
                  <Folders size={32} strokeWidth={1} style={{ stroke: 'url(#icon-gradient)' }} />
                  <div>
                    <GradientText className={''}>
                      <span className={'font-black text-3xl'}>20+</span>
                    </GradientText>
                    <p className={'text-xs text-gray-200'}>successful projects </p>
                  </div>
                </div>
                <div
                  className={
                    'flex items-center gap-2 px-2 py-3 bg-linear-to-br from-[#3C3361]/50 to-[#201847]/50 rounded-lg mt-4'
                  }
                >
                  <Star size={32} strokeWidth={1} style={{ stroke: 'url(#icon-gradient)' }} />
                  <div>
                    <GradientText className={''}>
                      <span className={'font-black text-3xl'}>100%</span>
                    </GradientText>
                    <p className={'text-xs text-gray-200'}>job success score</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Experience />
          <Education />
        </section>
        <Image
          src={LightingImg}
          alt="lighting background"
          className={'absolute pointer-none  w-full h-auto  object-contain -bottom-12 left-0 z-10'}
          style={{ zIndex: 50 }}
          width={800}
          height={260}
        />
      </main>
    </>
  );
}
