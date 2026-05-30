import { NavLink } from 'react-router-dom';
import { Home, FileSearch, Library, BarChart3 } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/analyze', icon: FileSearch, label: 'Analyze Case' },
  { to: '/library', icon: Library, label: 'Article Library' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={clsx(
          'fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out',
          {
            'translate-x-0': isOpen,
            '-translate-x-full lg:translate-x-0': !isOpen,
          }
        )}
      >
        <nav className="h-full overflow-y-auto p-4 pt-20 lg:pt-4">
          <ul className="space-y-2">
            {navItems.map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => onClose()}
                  className={({ isActive }) =>
                    clsx(
                      'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                      isActive
                        ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                        : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                    )
                  }
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-8 p-4 bg-primary-50 dark:bg-primary-900 dark:bg-opacity-20 rounded-lg">
            <h3 className="font-semibold text-sm text-primary-900 dark:text-primary-100 mb-2">
              Quick Stats
            </h3>
            <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <p>26 KCS Articles</p>
              <p>20 Sample Cases</p>
              <p>6 Categories</p>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}
