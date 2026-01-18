import { IIconProps } from '@/types/common.types';
import { type FC } from 'react';

export const CloseIcon: FC<IIconProps> = ({
  width = 48,
  height = 48,
  color = 'currentColor',
  ...props
}) => {
  return (
    <svg
      fill={color}
      width={width}
      height={height}
      viewBox="0 0 512 512"
      enableBackground="new 0 0 512 512"
      {...props}
    >
      <path
        d="M512,42.7L469.3,0l-128,128V0l-64,64l-0.1,170.8l170.8-0.1l64-64H384L512,42.7z M0,341.3h128L0,469.3L42.7,512l128-128v128
	l64-64l0.1-170.8L64,277.3L0,341.3z"
      />
    </svg>
  );
};
