import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Appointment } from '../types';
import AppointmentModal from '../components/AppointmentModal';

const Appointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      // Fetch appointments from Supabase
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .order('time', { ascending: true });

      if (error) throw error;

      // Map DB fields to our frontend type if necessary, or use as is if matches
      // Actually our types.ts matches the DB schema closely (snake_case vs camelCase mapping needed?)
      // DB: patient_name, patient_type, image_url
      // TS: patientName, patientType, imageUrl
      const mappedAppointments: Appointment[] = (data || []).map((item: any) => ({
        id: item.id,
        time: item.time,
        patientName: item.patient_name,
        patientType: item.patient_type || '',
        reason: item.reason || '',
        doctor: item.doctor || '',
        status: item.status,
        imageUrl: item.image_url || ''
      }));

      setAppointments(mappedAppointments);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="flex flex-col xl:flex-row max-w-[1600px] w-full mx-auto gap-6 h-full">
      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchAppointments}
      />

      {/* Left Panel: Main Calendar */}
      <section className="flex-1 flex flex-col bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-gray-700 overflow-hidden h-fit">
        {/* Calendar Toolbar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-5 border-b border-[#e5e7eb] dark:border-gray-700 gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-[#111418] dark:text-white">Outubro 2023</h2>
            <div className="flex items-center gap-1 bg-[#f0f2f5] dark:bg-gray-800 rounded-lg p-1">
              <button className="p-1 hover:bg-white dark:hover:bg-gray-700 rounded-md transition-colors text-[#5f758c]">
                <span className="material-symbols-outlined text-lg">chevron_left</span>
              </button>
              <button className="p-1 hover:bg-white dark:hover:bg-gray-700 rounded-md transition-colors text-[#5f758c]">
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {/* View Toggles */}
            <div className="flex bg-[#f0f2f5] dark:bg-gray-800 rounded-lg p-1 gap-1">
              <button className="px-3 py-1.5 text-sm font-medium text-[#5f758c] hover:text-[#111418] dark:hover:text-white rounded-md transition-colors">Dia</button>
              <button className="px-3 py-1.5 text-sm font-medium text-[#5f758c] hover:text-[#111418] dark:hover:text-white rounded-md transition-colors">Semana</button>
              <button className="px-3 py-1.5 text-sm font-bold bg-white dark:bg-gray-700 text-primary shadow-sm rounded-md transition-colors">Mês</button>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-md shadow-blue-200 dark:shadow-none"
            >
              <span className="material-symbols-outlined text-lg">add</span>
              <span>Novo Agendamento</span>
            </button>
          </div>
        </div>

        {/* Calendar Grid Header */}
        <div className="grid grid-cols-7 border-b border-[#e5e7eb] dark:border-gray-700 bg-[#f9fafb] dark:bg-gray-800">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
            <div key={day} className="py-3 text-center text-xs font-semibold text-[#5f758c] uppercase tracking-wider">{day}</div>
          ))}
        </div>

        {/* Calendar Grid Body */}
        <div className="flex-1 grid grid-cols-7 auto-rows-fr bg-[#e5e7eb] dark:bg-gray-700 gap-px border-b border-[#e5e7eb] dark:border-gray-700">
          {/* Previous Month Days */}
          {[29, 30].map(d => (
            <div key={`prev-${d}`} className="min-h-[120px] bg-white dark:bg-[#1a202c] p-2 opacity-50">
              <span className="text-sm font-medium text-[#5f758c]">{d}</span>
            </div>
          ))}

          {/* Calendar Days Logic - Simplified for Demo */}
          {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
            // Find appointments for this day (Mock logic: just checking if we want to show existing DB items on day 5 for demo, or actually map dates properly. For now, since schema stores time as TEXT string like "10:00", we don't have DATE column. I'll just list all appointments on Day 5 (Today) for demonstration, or maybe distribute them?)
            // Real implementation would parse Date. For now I'll just map the list to the "Upcoming" sidebar effectively, and show a few on the calendar visually.
            // Let's just render the list on the side properly, and keep calendar static-ish or just empty for now to avoid complexity without proper date logic in DB.
            return (
              <div key={day} className={`min-h-[120px] p-2 transition-colors ${day === 5 ? 'bg-blue-50/50 dark:bg-blue-900/20' : 'bg-white dark:bg-[#1a202c] hover:bg-blue-50/30 dark:hover:bg-blue-900/10'}`}>
                <div className="flex justify-between items-start mb-1">
                  <span className={`flex items-center justify-center size-7 rounded-full text-sm font-bold shadow-sm ${day === 5 ? 'bg-primary text-white' : 'text-[#111418] dark:text-gray-300'}`}>{day}</span>
                </div>
                {/* Visual Placeholder for functionality */}
                {day === 5 && appointments.length > 0 && (
                  <div className="mt-1 flex flex-col gap-1">
                    <div className="w-full bg-blue-100 dark:bg-blue-900/40 border-l-4 border-primary rounded-r p-1.5 cursor-pointer hover:brightness-95 transition-all">
                      <p className="text-xs font-bold text-blue-900 dark:text-blue-100 truncate">{appointments.length} Agendamentos</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Right Panel: Sidebar */}
      <aside className="w-full xl:w-96 flex flex-col gap-6 shrink-0">
        {/* Mini Calendar */}
        <div className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-gray-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
            <span className="text-sm font-bold text-[#111418] dark:text-white">Outubro 2023</span>
            <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
          </div>
          <div className="grid grid-cols-7 mb-2">
            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => <span key={d} className="text-xs text-center text-[#5f758c] font-medium py-1">{d}</span>)}
          </div>
          <div className="grid grid-cols-7 gap-y-1">
            {/* Visual Mini Calendar */}
            <span className="text-xs text-center py-2 text-gray-300">29</span>
            <span className="text-xs text-center py-2 text-gray-300">30</span>
            {[1, 2, 3, 4].map(d => <span key={d} className="text-xs text-center py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full cursor-pointer">{d}</span>)}
            <span className="text-xs text-center py-2 bg-primary text-white rounded-full font-bold">5</span>
            {[6, 7, 8, 9, 10, 11, 12, 13, 14].map(d => <span key={d} className="text-xs text-center py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full cursor-pointer">{d}</span>)}
          </div>
        </div>

        {/* Upcoming List */}
        <div className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-gray-700 flex flex-col flex-1 overflow-hidden">
          <div className="p-4 border-b border-[#e5e7eb] dark:border-gray-700 flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#111418] dark:text-white">Próximos</h3>
            <button className="text-primary text-xs font-bold hover:underline">Ver Todos</button>
          </div>
          <div className="flex flex-col overflow-y-auto max-h-[500px]">
            {loading ? (
              <div className="p-8 text-center text-slate-500">Carregando...</div>
            ) : appointments.length === 0 ? (
              <div className="p-8 text-center text-slate-500">Nenhum agendamento encontrado.</div>
            ) : (
              appointments.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <div className="relative size-12 rounded-full overflow-hidden border border-gray-200 shrink-0">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${item.imageUrl}")` }}></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <h4 className="text-sm font-bold text-[#111418] dark:text-white truncate">{item.patientName}</h4>
                      <span className="text-xs font-medium bg-blue-100 text-blue-600 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">{item.time}</span>
                    </div>
                    <p className="text-xs text-[#5f758c]">{item.reason} • {item.doctor}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Appointments;