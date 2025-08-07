import React from 'react';
import Link from 'next/link';
import { cn } from '@/utils';

interface SidebarProps {
  className?: string;
}

const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: '📊',
  },
  {
    title: 'Users',
    href: '/users',
    icon: '👥',
  },
  {
    title: 'Products',
    href: '/products',
    icon: '📦',
  },
  {
    title: 'Analytics',
    href: '/analytics',
    icon: '📈',
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: '⚙️',
  },
];

export function Sidebar({ className }: SidebarProps) {
  return (
    <div className={cn('pb-12 w-64', className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Navigation
          </h2>
          <div className="space-y-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
              >
                <span className="mr-2">{item.icon}</span>
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
