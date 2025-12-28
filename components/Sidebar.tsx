import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { NavItem } from '../types';
import { useAuth } from '../contexts/AuthContext';

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', path: '/' },
  { label: 'Agendamentos', icon: 'calendar_month', path: '/appointments' },
  { label: 'Pacientes', icon: 'pets', path: '/patients' },
  { label: 'Configurações', icon: 'settings', path: '/settings' },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <aside className="hidden md:flex w-[260px] flex-col border-r border-[#e2e8f0] bg-white dark:bg-[#1a242d] dark:border-[#2a3441] shrink-0 transition-all duration-300">
      <div className="flex h-full flex-col justify-between px-4 py-6">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3 px-2">
            <div className="bg-primary flex items-center justify-center rounded-xl size-10 text-white shadow-md shadow-primary/30">
              <span className="material-symbols-outlined text-[24px]">pets</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[#0f172a] dark:text-white text-lg font-bold leading-tight tracking-tight">VetCare Clinic</h1>
              <p className="text-[#64748b] dark:text-[#9ca3af] text-xs font-medium">Admin Dashboard</p>
            </div>
          </div>

          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'text-[#64748b] hover:bg-slate-50 hover:text-primary dark:text-[#9ca3af] dark:hover:bg-[#2a3441] dark:hover:text-white'
                  }`
                }
              >
                <span className={`material-symbols-outlined ${location.pathname === item.path ? 'filled' : ''}`}>
                  {item.icon}
                </span>
                <p className="text-sm font-medium">{item.label}</p>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#e2e8f0] dark:border-[#2a3441] pt-6">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#64748b] hover:bg-red-50 hover:text-red-600 dark:text-[#9ca3af] dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors w-full text-left"
          >
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium">Log Out</p>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
