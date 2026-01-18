'use client';

import clsx from 'clsx';
import { FC, useState } from 'react';
import cls from './style.module.css';
import { IButtonProps } from './types';

export const Button: FC<IButtonProps> = ({ children, width, padding }) => {
  const [startAnimation, setStartAnimation] = useState(false);
  return (
    <button
      style={{ width: width, padding: padding }}
      className={cls.button}
      onMouseOut={() => setStartAnimation(true)}
      onMouseOver={() => setStartAnimation(false)}
    >
      <div style={{ width: width ? `calc(${width} + 32px)` : '' }}>
        <div className={clsx(cls.item, startAnimation && cls.start)}>{children}</div>
        <div className={cls.item}>{children}</div>
      </div>
    </button>
  );
};

Button.displayName = 'Button';
