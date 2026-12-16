import { StudyingData } from '@/lib/mok/expiriece.config';
import { Globe, GraduationCap, ShieldHalf } from 'lucide-react';

export const Education = () => {
  return (
    <div className="p-4 relative z-100 flex justify-between gap-2">
      <div className="flex-2">
        <div className="flex items-center gap-2 uppercase text-sm font-bold">
          <GraduationCap
            style={{
              stroke: 'url(#icon-gradient)',
            }}
            size={24}
          />{' '}
          <span>Education</span>
        </div>
        <p className="text-xs text-gray-300">College degree in Heavy Vehicle Repair</p>
        <p>2004-2007</p>
      </div>
      <div className="flex-3 pl-2">
        <div className="flex items-center gap-2 uppercase text-sm font-bold">
          <ShieldHalf
            size={24}
            style={{
              stroke: 'url(#icon-gradient)',
            }}
          />{' '}
          <span>CERTIFICATIONS</span>
        </div>
        <ol>
          {StudyingData.map((item, ind) => (
            <li className="list-disc" key={ind}>
              <p className="text-xs text-gray-300">{item.title}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="flex-2">
        <div className="flex items-center gap-2 uppercase text-sm font-bold">
          <Globe
            size={24}
            style={{
              stroke: 'url(#icon-gradient)',
            }}
          />
          <span>Languages</span>
        </div>
        <p className="text-xs text-gray-300 mt-4">English - B1</p>
        <p className="text-xs text-gray-300 mt-2">Russian - Native</p>
      </div>
    </div>
  );
};
