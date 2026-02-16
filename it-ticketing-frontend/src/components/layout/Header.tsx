'use client';

import { signOut } from 'next-auth/react';
import { Bell, LogOut, User } from 'lucide-react';

export default function Header({ user }: { user: any }) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            PAC BIZ IT Ticketing System
          </h1>
          <p className="text-sm text-gray-500">
            Welcome back, {user.name}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-600 hover:text-gray-800">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-600 rounded-full" />
          </button>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">
              <User size={16} />
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-800">{user.name}</p>
              <p className="text-gray-500 capitalize">{user.role}</p>
            </div>
          </div>

          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="p-2 text-gray-600 hover:text-red-600"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
