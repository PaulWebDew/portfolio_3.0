'use client';
import { Comet } from '@/components/ui/Comet';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import cls from './Footer.module.css';

export const Footer = () => {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <footer className={cls.footerWrapper}>
      <div className="flex-1 h-full relative flex">
        <svg
          className="absolute top-0 left-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <linearGradient id="footerGradientTopLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primaryLight)" stopOpacity="0.4" />
            <stop offset="20%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#footerGradientTopLeft)" />
        </svg>
        <svg
          className="absolute top-0 right-0 rotate-y-180  w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <linearGradient id="footerGradientTopLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primaryLight)" stopOpacity="0.4" />
            <stop offset="20%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#footerGradientTopLeft)" />
        </svg>
        <div className="flex-1 w-full h-full flex items-center justify-between relative z-11">
          <Link href={'/'} className={cn(cls.footerButton)}>
            <span className={cn(pathname === '/' && cls.active)}>Home</span>
            {pathname === '/' && <Comet />}
          </Link>
          <Link
            href={'/about'}
            className={cn(cls.footerButton, 'border-l-2 border-r-2 border-primary/70')}
          >
            <span className={cn(pathname === '/about' && cls.active)}>About Me</span>
            {pathname === '/about' && <Comet />}
          </Link>
          <Link href={'/cases'} className={cls.footerButton}>
            <span className={cn(pathname === '/cases' && cls.active)}>Cases</span>
            {pathname === '/cases' && <Comet />}
          </Link>
        </div>
      </div>
    </footer>
  );
};
