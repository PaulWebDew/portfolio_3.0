'use client';

import { CloseIcon } from '@/assets/svg';
import GradientText from '@/components/GradientText';
import { ICase } from '@/lib/mok/gallery.config';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import Link from 'next/link';
import { FC, HTMLAttributes, useEffect } from 'react';

export interface ICaseModalProps extends HTMLAttributes<HTMLDivElement> {
  data: ICase | null;
  onClose: () => void;
}

export const CaseModal: FC<ICaseModalProps> = ({ data, onClose, ...props }) => {
  useGSAP(() => {
    gsap.to('#overflow', { opacity: 1, duration: 0.3 });
    gsap.to('#modal', { opacity: 1, scale: 1, duration: 1, ease: 'bounce.out' });
  }, [data]);

  const handleClose = () => {
    gsap.to('#overflow', { opacity: 0, duration: 0.3, delay: 0.2 });
    gsap.to('#modal', { opacity: 0, scale: 0, duration: 0.5 }).then(onClose);
  };

  useEffect(() => {
    const handleKeyTap = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    document.addEventListener('keydown', handleKeyTap);
    return () => document.removeEventListener('keydown', handleKeyTap);
  }, []);

  return (
    <div
      onClick={handleClose}
      id="overflow"
      className="w-dvw h-dvh absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 backdrop-blur-md bg-white/10 flex items-center justify-center z-50 opacity-0"
      {...props}
    >
      <div
        id="modal"
        className="w-[96dvw] overflow-y-auto pt-12 md:pt-4  md:w-[80dvw] h-[90dvh] md:h-[80dvh] max-w-frame rounded-2xl border-primary border-2 opacity-0 scale-0 relative bg-linear-to-br from-background/90 to-primary/90"
        onClick={(e) => e.stopPropagation()}
      >
        <CloseIcon
          role="button"
          className="absolute z-3 top-4 right-4 w-6 md:w-8 h-auto text-white/50 cursor-pointer hover:w-9 hover:text-white/80 transition-all "
          onClick={handleClose}
        />
        <div className="flex flex-col md:flex-row w-full items-center p-2 md:p-12 gap-4 md:gap-12 justify-center md:justify-around relative z-1">
          <div className="rounded-[calc((11%+5rem)/3.5)] overflow-hidden w-[1040px] max-w-full  bg-red-50 transition-transform  border-2 border-primary/50 hover:border-primary shadow-lg">
            <video
              width="1040"
              height="650"
              controls={false}
              muted={true}
              autoPlay={true}
              preload="true"
              loop={true}
            >
              <source src={data?.desktop} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="rounded-[calc((11%+5.5rem)/3)] overflow-hidden w-[320px] max-w-4/7 bg-red-50 transition-transform  border-2 border-primary/50 hover:border-primary shadow-lg">
            <video
              width="320"
              height="840"
              controls={false}
              muted={true}
              autoPlay={true}
              preload="true"
              loop={true}
            >
              <source src={data?.mobile} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
        <div className="p-4 md:p-12 flex flex-col md:flex-row justify-center items-center md:items-baseline gap-6 md:gap-20">
          <GradientText showBorder>
            <Link
              className="py-2 px-8 block text-xl font-semibold"
              target="blank"
              href={data?.href || '#'}
            >
              Visit site
            </Link>
          </GradientText>
          <p className="text-lg text-center md:text-start md:text-3xl max-w-full md:max-w-1/2 font-semibold text-white">
            {data?.description}
          </p>
        </div>
      </div>
    </div>
  );
};
