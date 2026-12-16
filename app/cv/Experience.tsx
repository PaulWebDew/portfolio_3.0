import GradientText from '@/components/GradientText';
import { experienceData } from '@/lib/mok/expiriece.config';
import { Building2 } from 'lucide-react';
import { Projects } from './Projects';

export const Experience = () => {
  return (
    <div className={'pl-4 pt-4 relative z-100'}>
      <div className={'border border-gray-200/20 p-3 rounded-lg'}>
        <div>
          <p className={'text-lg font-medium uppercase'}>expirience</p>
          <div className={'h-px rounded-full w-18 bg-linear-to-r from-[#a150b0] to-[#271cd0]'} />
        </div>
        <div className={'flex gap-2'}>
          <div className={'flex flex-col justify-between'}>
            {experienceData.map((item, ind) => (
              <div key={ind} className={'flex flex-col gap-0 mt-4 text-sm text-gray-400'}>
                {item.date.split(' - ').map((i, k) => (
                  <div key={k} className={'flex flex-col items-center'}>
                    <span>{i}</span>{' '}
                    {k === 0 && <span className={'text-2xl leading-3 block mx-auto'}>-</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className={'flex flex-col justify-between py-10 relative'}>
            <div
              className={
                'h-full  w-px bg-linear-to-b from-cyan-600/20 via-50% via-cyan-600  to-cyan-600/20 absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2'
              }
            ></div>
            {experienceData.map((item, ind) => (
              <div key={ind} className={'w-3 h-3 rounded-full bg-cyan-600'}></div>
            ))}
          </div>

          <div className={'flex flex-col justify-between'}>
            {experienceData.map((item, ind) => (
              <div key={ind} className={'flex flex-col gap-0 mt-4 text-sm text-gray-400'}>
                <GradientText className={'text-base'}>
                  {item.title} <span className={'text-xs'}>({item.level})</span>
                </GradientText>
                <span className={'flex items-center gap-2 underline'}>
                  <Building2 size={14} />
                  {item.company}
                </span>
                <div className={'leading-2 mt-1'}>
                  {item.workflow.map(
                    (i, k) =>
                      k < 2 && (
                        <span key={k} className={'text-xs text-gray-400'}>
                          {i}
                        </span>
                      )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <Projects />
      </div>
    </div>
  );
};
