import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Appointment } from '../types';

const REVENUE_DATA = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 6000 },
  { name: 'Wed', value: 3000 },
  { name: 'Thu', value: 7500 },
  { name: 'Fri', value: 5500 },
  { name: 'Sat', value: 9000 },
];

const TODAY_SCHEDULE: Appointment[] = [
  {
    id: '1',
    time: '09:00 AM',
    patientName: 'Buddy',
    patientType: 'Golden Retriever',
    reason: 'Vaccination',
    doctor: 'Dr. Smith',
    status: 'Confirmed',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABWJvv6naTQ1HrAEmYOdauJFXBieaVHtvjMFey4M5nTrH2F--9q6Tk3FACndEIsiHar8zdAATBSmIgcnZtrI_oOUZ51vrvzF-cbuQdMCMemIirjd33t5hX_O_LE8vs3Ybu91lkKvWnb9e4kC0vMHlIJbCNn9U7bXrD_tAH_ZpEsZ_dVfBtqy3v9ebSqUAm7L3eKoG8WPhx4b49uw2RTkyyDGnUe97wpYN3CIIUahRSswy71Ujus0L4Dz0gcmTEfdFfLF9P3WmkHIU'
  },
  {
    id: '2',
    time: '10:15 AM',
    patientName: 'Luna',
    patientType: 'Siamese Cat',
    reason: 'Check-up',
    doctor: 'Dr. Lee',
    status: 'Checked In',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4KldCRYu8vNdEPiHzPNlS715MhwYZuAIifYENwtR3jXIs9zBhI6B8UHX_-h90ljHMHivGKwsWL7NjwKPoDt801YGQe6wjUfikta4aG7_9GozMGG4WhMIKrwMbOs5ZrUnmq9wC8OBfVYKiU1UIpa_qicblDOXjH_wNrG7xomGJA5LOyrYtDFgbKrcXx7zV1SHryf6IBUwGNk0XAvvWfmtyiBP68nGakxzOzpvHNJcudWbVP3tibejgUDOnSeQ0fmnCEqXh3qFDse0'
  },
  {
    id: '3',
    time: '11:30 AM',
    patientName: 'Max',
    patientType: 'Bulldog',
    reason: 'Dental Cleaning',
    doctor: 'Dr. Smith',
    status: 'Pending',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8E4dat_9KxNIHJalnLadC3NtGkjBbOJkLrlldKddFNkxSiEwarS5nHhoc6GkqcC44IB-RMIWVHvpXL9WO0rBufxUATt5tVsxLwfvLZwqHF3N4pYfAha7U7B7MM5FqI9W083ucdGprNlyPE8Gd6dYQ3sR-LdKmDMShoc0pnX5q9-hWBwBZdRjXJZH8l20KFM01POe_cnVCJUvVsPoBxGq-x4wvkRqFyrg4U8z5LYk4y8N74FfxGsOWfOx_nTmQAv9pJhqz4FfsuIM'
  },
  {
    id: '4',
    time: '01:00 PM',
    patientName: 'Polly',
    patientType: 'Parrot',
    reason: 'Wing Clip',
    doctor: 'Dr. Lee',
    status: 'Confirmed',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTuDTdvygFODe3AsfAwmC8vsKP_BRDJk00ExCz94RDQrVu4vDD0FChdmhKkNYrut-63Baej2ludxZfbJisyd9WwvWGZIkuZOsBkvXntkPdEsUmNYmY8Vu8F-U0k0rOG9evBE2kqyeoqhKNCry89VMfI5yMvm9W-1uMP4Ab6lNMKLZwjlX0dcdcb0PP0rPn5pSWGmDqvv-eKZYxK5Er9Q4e71a96KH-5w3YESCJbHDBn_Eyp37Mt_D7fnItS-6e6OzsS_Oh_5oSNts'
  }
];

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
      {/* Stats Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stat 1 */}
        <div className="relative overflow-hidden flex flex-col justify-between gap-4 rounded-2xl bg-white dark:bg-[#1a242d] p-6 shadow-sm border border-[#e2e8f0] dark:border-[#2a3441] group hover:border-primary/30 transition-all">
          <div className="flex justify-between items-start z-10">
            <div className="flex flex-col gap-1">
              <span className="text-[#64748b] dark:text-[#9ca3af] text-sm font-medium flex items-center gap-2">
                <span className="size-2 rounded-full bg-blue-500"></span> Total Patients
              </span>
              <h3 className="text-[#0f172a] dark:text-white text-3xl font-bold mt-1">1,240</h3>
            </div>
            <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-2xl">pets</span>
            </div>
          </div>
          <div className="flex items-center gap-2 z-10">
            <div className="flex items-center text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full text-xs font-semibold">
              <span className="material-symbols-outlined text-[14px] mr-0.5">trending_up</span>
              12%
            </div>
            <span className="text-[#94a3b8] text-xs">increase vs last month</span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="relative overflow-hidden flex flex-col justify-between gap-4 rounded-2xl bg-white dark:bg-[#1a242d] p-6 shadow-sm border border-[#e2e8f0] dark:border-[#2a3441] group hover:border-primary/30 transition-all">
          <div className="flex justify-between items-start z-10">
            <div className="flex flex-col gap-1">
              <span className="text-[#64748b] dark:text-[#9ca3af] text-sm font-medium flex items-center gap-2">
                <span className="size-2 rounded-full bg-amber-500"></span> Upcoming Appointments
              </span>
              <h3 className="text-[#0f172a] dark:text-white text-3xl font-bold mt-1">8</h3>
            </div>
            <div className="size-12 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-2xl">event_upcoming</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 dark:bg-[#2a3441] rounded-lg p-2 flex items-center justify-between text-xs z-10">
            <div className="flex items-center gap-2">
              <span className="font-medium text-[#0f172a] dark:text-white">Next:</span>
              <span className="text-[#64748b]">Buddy (Vaccination)</span>
            </div>
            <span className="text-primary font-semibold">14:00</span>
          </div>
        </div>

        {/* Stat 3 (Chart) */}
        <div className="relative overflow-hidden flex flex-col justify-between gap-4 rounded-2xl bg-white dark:bg-[#1a242d] p-6 shadow-sm border border-[#e2e8f0] dark:border-[#2a3441] group hover:border-primary/30 transition-all">
          <div className="flex justify-between items-start z-10 w-full mb-2">
            <div className="flex flex-col gap-1">
              <span className="text-[#64748b] dark:text-[#9ca3af] text-sm font-medium flex items-center gap-2">
                <span className="size-2 rounded-full bg-green-500"></span> Revenue Trends
              </span>
              <h3 className="text-[#0f172a] dark:text-white text-3xl font-bold mt-1">$12.4k</h3>
            </div>
            <div className="size-12 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-2xl">payments</span>
            </div>
          </div>
          {/* Recharts Implementation */}
          <div className="h-16 w-full z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_DATA}>
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {REVENUE_DATA.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={`rgba(4, 102, 200, ${(index + 2) * 0.1 + 0.2})`} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Schedule Table */}
        <section className="xl:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[#0f172a] dark:text-white text-lg font-bold leading-tight">Today's Schedule</h3>
            <div className="flex gap-2">
              <button className="flex items-center gap-1 text-sm font-medium text-[#64748b] hover:text-primary transition-colors bg-white dark:bg-[#2a3441] px-3 py-1.5 rounded-lg border border-[#e2e8f0] dark:border-[#2a3441] shadow-sm">
                <span className="material-symbols-outlined text-[16px]">filter_list</span> Filter
              </button>
              <button className="flex items-center gap-1 text-sm font-medium text-white bg-primary hover:bg-primary-dark transition-colors px-3 py-1.5 rounded-lg shadow-sm shadow-primary/30">
                View All
              </button>
            </div>
          </div>
          
          <div className="bg-white dark:bg-[#1a2d] rounded-2xl border border-[#e2e8f0] dark:border-[#2a3441] overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#f8fafc] dark:bg-[#2a3441] border-b border-[#e2e8f0] dark:border-[#2a3441]">
                    <th className="px-6 py-4 text-xs font-semibold text-[#64748b] dark:text-[#9ca3af] uppercase tracking-wider w-24">Time</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#64748b] dark:text-[#9ca3af] uppercase tracking-wider">Patient</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#64748b] dark:text-[#9ca3af] uppercase tracking-wider">Reason</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#64748b] dark:text-[#9ca3af] uppercase tracking-wider">Doctor</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#64748b] dark:text-[#9ca3af] uppercase tracking-wider text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#2a3441]">
                  {TODAY_SCHEDULE.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50 dark:hover:bg-[#202b36] transition-colors group">
                      <td className="px-6 py-4 text-sm text-[#0f172a] dark:text-white font-medium">{apt.time}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-full bg-cover bg-center shrink-0 border border-slate-100 dark:border-slate-700" style={{ backgroundImage: `url("${apt.imageUrl}")` }}></div>
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-[#0f172a] dark:text-white">{apt.patientName}</span>
                            <span className="text-xs text-[#64748b] dark:text-[#9ca3af]">{apt.patientType}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#64748b] dark:text-[#9ca3af]">{apt.reason}</td>
                      <td className="px-6 py-4 text-sm text-[#64748b] dark:text-[#9ca3af]">{apt.doctor}</td>
                      <td className="px-6 py-4 text-right">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium border
                          ${apt.status === 'Confirmed' ? 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800' : ''}
                          ${apt.status === 'Checked In' ? 'bg-green-50 text-green-700 border-green-100 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800' : ''}
                          ${apt.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800' : ''}
                        `}>
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Sidebar Components */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h3 className="text-[#0f172a] dark:text-white text-lg font-bold leading-tight">Calendar</h3>
            <div className="bg-white dark:bg-[#1a2d] rounded-2xl border border-[#e2e8f0] dark:border-[#2a3441] p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-base font-semibold text-[#0f172a] dark:text-white">October 2023</span>
                <div className="flex gap-1">
                  <button className="p-1 hover:bg-slate-100 dark:hover:bg-[#2a3441] rounded-full text-[#64748b]"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
                  <button className="p-1 hover:bg-slate-100 dark:hover:bg-[#2a3441] rounded-full text-[#64748b]"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
                </div>
              </div>
              <div className="grid grid-cols-7 text-center text-xs text-[#94a3b8] mb-2 font-medium">
                <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                 {/* Visual Mock of Calendar Days */}
                <div className="p-2 text-[#cbd5e1]">29</div>
                <div className="p-2 text-[#cbd5e1]">30</div>
                {[1,2,3,4,5,6,7,8].map(d => <div key={d} className="p-2 text-[#0f172a] dark:text-white">{d}</div>)}
                <div className="p-2 bg-primary text-white rounded-lg shadow-sm font-semibold">9</div>
                <div className="p-2 relative text-[#0f172a] dark:text-white">10 <div className="absolute bottom-1 left-1/2 -translate-x-1/2 size-1 bg-amber-500 rounded-full"></div></div>
                {[11,12,13].map(d => <div key={d} className="p-2 text-[#0f172a] dark:text-white">{d}</div>)}
                <div className="p-2 relative text-[#0f172a] dark:text-white">14 <div className="absolute bottom-1 left-1/2 -translate-x-1/2 size-1 bg-blue-500 rounded-full"></div></div>
                {[15,16,17,18,19].map(d => <div key={d} className="p-2 text-[#0f172a] dark:text-white">{d}</div>)}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[#0f172a] dark:text-white text-lg font-bold leading-tight">Recent Activity</h3>
              <button className="text-[#64748b] dark:text-[#9ca3af] hover:text-primary transition-colors">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
            <div className="bg-white dark:bg-[#1a2d] rounded-2xl border border-[#e2e8f0] dark:border-[#2a3441] p-5 shadow-sm">
              <div className="relative flex flex-col gap-6">
                <div className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-[#f1f5f9] dark:bg-[#2a3441]"></div>
                {/* Activity Items */}
                <div className="relative flex gap-4">
                  <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/20 border border-white dark:border-[#1a2d] shadow-sm">
                    <span className="material-symbols-outlined text-primary text-sm">check</span>
                  </div>
                  <div className="flex flex-col gap-0.5 pt-1">
                    <p className="text-sm font-medium text-[#0f172a] dark:text-white">Rex checked in</p>
                    <p className="text-xs text-[#64748b] dark:text-[#9ca3af]">Reception • 2 mins ago</p>
                  </div>
                </div>
                <div className="relative flex gap-4">
                  <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-purple-50 dark:bg-purple-900/20 border border-white dark:border-[#1a2d] shadow-sm">
                    <span className="material-symbols-outlined text-purple-600 text-sm">lab_panel</span>
                  </div>
                  <div className="flex flex-col gap-0.5 pt-1">
                    <p className="text-sm font-medium text-[#0f172a] dark:text-white">Lab result: Luna</p>
                    <p className="text-xs text-[#64748b] dark:text-[#9ca3af]">Blood work • 15 mins ago</p>
                  </div>
                </div>
                <div className="relative flex gap-4">
                  <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-green-50 dark:bg-green-900/20 border border-white dark:border-[#1a2d] shadow-sm">
                    <span className="material-symbols-outlined text-green-600 text-sm">add_circle</span>
                  </div>
                  <div className="flex flex-col gap-0.5 pt-1">
                    <p className="text-sm font-medium text-[#0f172a] dark:text-white">New patient</p>
                    <p className="text-xs text-[#64748b] dark:text-[#9ca3af]">Oliver (Cat) • 1 hr ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;