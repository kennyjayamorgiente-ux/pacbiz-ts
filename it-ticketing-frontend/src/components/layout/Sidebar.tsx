'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  FileText, 
  Settings,
  Clock,
  FolderTree
} from 'lucide-react';

const menuItems: Record<string, Array<{ icon: any; label: string; href: string }>> = {
  admin: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
    { icon: Ticket, label: 'Tickets', href: '/admin/tickets' },
    { icon: Users, label: 'Users', href: '/admin/users' },
    { icon: FileText, label: 'Reports', href: '/admin/reports' },
    { icon: Clock, label: 'SLA Config', href: '/admin/sla-config' },
    { icon: FolderTree, label: 'Categories', href: '/admin/categories' },
    { icon: Settings, label: 'Settings', href: '/admin/settings' },
  ],
  technician: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/technician' },
    { icon: Ticket, label: 'My Tickets', href: '/technician/my-tickets' },
    { icon: Ticket, label: 'All Tickets', href: '/technician/all-tickets' },
    { icon: FileText, label: 'Performance', href: '/technician/performance' },
  ],
  user: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user' },
    { icon: Ticket, label: 'My Tickets', href: '/user/my-tickets' },
    { icon: Ticket, label: 'Create Ticket', href: '/user/create-ticket' },
  ],
};

export default function Sidebar({ role }: { role: string }) {
  const pathname = usePathname();
  const items = menuItems[role] || menuItems.user;

  return (
    <aside className="w-64 bg-white shadow-md min-h-screen">
      <nav className="p-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
