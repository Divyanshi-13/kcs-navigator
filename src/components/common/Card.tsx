import type { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({ children, className, padding = 'md', hover = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm',
        {
          'p-3': padding === 'sm',
          'p-4 md:p-6': padding === 'md',
          'p-6 md:p-8': padding === 'lg',
          'hover:shadow-md transition-shadow cursor-pointer': hover,
        },
        className
      )}
    >
      {children}
    </div>
  );
}
