import React from 'react';
import { useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
    const location = useLocation();

    // Determine title based on path
    const getPageTitle = () => {
        switch (location.pathname) {
            case '/': return 'Dashboard Overview';
            case '/appointments': return 'Agendamentos';
            case '/patients': return 'Gestión de Pacientes';
            case '/settings': return 'Configurações';
            default: return 'VetCare Pro';
        }
    };

    return (
        <header className="flex items-center justify-between gap-4 border-b border-[#e2e8f0] bg-white/80 backdrop-blur-md sticky top-0 z-20 dark:bg-[#1a242d]/90 dark:border-[#2a3441] px-6 py-4 shrink-0">
            <div className="flex items-center gap-4">
                <button className="md:hidden p-2 text-[#64748b]">
                    <span className="material-symbols-outlined">menu</span>
                </button>
                <div className="flex flex-col">
                    <h2 className="text-[#0f172a] dark:text-white text-xl font-bold leading-tight">{getPageTitle()}</h2>
                    <p className="text-[#64748b] dark:text-[#9ca3af] text-sm hidden sm:block">Welcome back, Dr. Sarah</p>
                </div>
            </div>

            <div className="flex items-center gap-6 flex-1 justify-end">
                <div className="hidden md:flex max-w-[320px] w-full items-center rounded-full bg-[#f1f5f9] dark:bg-[#2a3441] h-10 px-4 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                    <span className="material-symbols-outlined text-[#94a3b8] text-[20px]">search</span>
                    <input
                        className="w-full bg-transparent border-none text-sm text-[#0f172a] dark:text-white placeholder:text-[#94a3b8] focus:ring-0 ml-2 outline-none"
                        placeholder="Search..."
                    />
                </div>

                <div className="flex items-center gap-4">
                    <button className="relative flex items-center justify-center size-10 rounded-full hover:bg-slate-100 dark:hover:bg-[#2a3441] text-[#64748b] transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#1a2d]"></span>
                    </button>
                    <div className="h-8 w-[1px] bg-[#e2e8f0] dark:bg-[#2a3441]"></div>
                    <button className="flex items-center gap-3 group">
                        <div
                            className="bg-center bg-no-repeat bg-cover rounded-full size-10 border-2 border-white dark:border-[#1a2d] shadow-sm group-hover:ring-2 group-hover:ring-primary/20 transition-all"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD0L-DTvxVJPbWmWo8ed29H6wjiR_WUc14Z5Hrcn2J3pxN6tA0nkl1vfjWj-rLU7i6ZGQ1judBY3e8ILhdSDw2GXJkU7SnNeT6h6ocH4Do_dGIQJPBCcGGDHdA1Rto5SGspP3UpClXbBuN0tLfxzWpkW7gNyQpDVMKOIIbVhz3ZfwOYbeNQ3wF5NrLXU2gXSLKeNQSMsKm9tB9odGfe42G0THQnN6nY38uM1IxvRn0Pq9W0j8ndjPua-Ng3Al8ytIUhrbkC2QH48ac")' }}
                        ></div>
                        <div className="hidden lg:flex flex-col items-start">
                            <span className="text-sm font-semibold text-[#0f172a] dark:text-white">Dr. Sarah</span>
                            <span className="text-xs text-[#64748b]">Veterinarian</span>
                        </div>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
