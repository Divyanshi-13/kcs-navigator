import type { ReactNode } from 'react';
import clsx from 'clsx';
import type { Category, Severity } from '../../types';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full',
        {
          'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300': variant === 'default',
          'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300': variant === 'primary',
          'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300': variant === 'success',
          'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300': variant === 'warning',
          'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300': variant === 'danger',
          'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300': variant === 'info',
          'px-2 py-0.5 text-xs': size === 'sm',
          'px-2.5 py-1 text-sm': size === 'md',
        },
        className
      )}
    >
      {children}
    </span>
  );
}

export function CategoryBadge({ category }: { category: Category }) {
  const variantMap: Record<Category, 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
    Networking: 'info',
    Authentication: 'warning',
    Provisioning: 'primary',
    Storage: 'success',
    Performance: 'danger',
    General: 'default',
  };

  return <Badge variant={variantMap[category]}>{category}</Badge>;
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  const variantMap: Record<Severity, 'danger' | 'warning' | 'info' | 'default'> = {
    critical: 'danger',
    high: 'warning',
    medium: 'info',
    low: 'default',
  };

  return <Badge variant={variantMap[severity]}>{severity.toUpperCase()}</Badge>;
}
