import { CasesData } from '@/lib/mok/gallery.config';
import Image from 'next/image';

export const Projects = () => {
  const featuredCases = CasesData.filter((item) => item.isFeatured);
  return (
    <div className={'mt-8 relative'}>
      <div>
        <p className={'text-lg font-medium uppercase'}>FEATURED PROJECTS</p>
        <div className={'h-px rounded-full w-18 bg-linear-to-r from-[#a150b0] to-[#271cd0]'} />
      </div>
      <div className="flex items-center gap-4 mt-4">
        {featuredCases.map((item, idx) => (
          <div key={idx} className="w-max flex flex-col items-center justify-center">
            <Image
              src={item.src}
              alt={item.title}
              width={200}
              height={200}
              className="w-32 h-auto aspect-video rounded-md border border-gray-200/50"
            />
            <a
              href={item.href}
              target="_blank"
              className="text-sm  text-center mx-auto block underline mt-2"
            >
              {item.title}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
