import React from 'react';
import { Patient } from '../types';

const PATIENTS_DATA: Patient[] = [
  { id: 'PT-2045', name: 'Luna', species: 'Perro', breed: 'Golden Retriever', owner: 'Juan Pérez', ownerContact: '+34 612 345 678', ownerEmail: '', lastVisit: '12 Oct 2023', status: 'Activo', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeDfhwHWroPzNL2JQ9-Un995hsYkkVaQaV3tJ0VMseqoG09cMybZvfOSmmbAZtwr8kHE6a_fmjMMpP0jOikpJTIhXJSo-45-Y8qk7CP1hPqIhPKNIA53Kp1H4Bfp5tfuNF6MPJo-diSyIur0tgqFDKaDqC6gTgJggWUKCFbUAQEKVlOOryDSoJmT3i3uIdxHFbbdx1MejiSChS7mxprt7zB0b_EiEd-k_C7ZC-7bai6DBAk-4PanWNSeXLePr0vrZth7eD5L62FEo' },
  { id: 'PT-2046', name: 'Simba', species: 'Gato', breed: 'Siamés', owner: 'Maria Garcia', ownerContact: 'maria.g@email.com', ownerEmail: '', lastVisit: '05 Sep 2023', status: 'En Tratamiento', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDen207NAuyyNrpHt7ixmV3TmCcImLkSP0kN6ryVnchIW6fG50Z01IDNM4KTf2ZUgmh5233f-UcERJ7Da6XqHTfUeIh17lD_IZQSqQVLtvj5mXZ0t5yOQL7T5PYsX3BucKDp3WnJEU91mAk4V1ge7LW0GgAScYWs-TF6DM5xJXqdAANGMxuB61IBVwAmo-fJ3SVuxATVa1WUhzy9bKtbh11o8CTSFR7r_69Z67kbIxK9uevx7XV_G8c33uR-yhynOTfHbdRs4PUXao' },
  { id: 'PT-2050', name: 'Rocky', species: 'Perro', breed: 'Bulldog Francés', owner: 'Carlos Rodriguez', ownerContact: '+34 699 888 777', ownerEmail: '', lastVisit: '22 Ago 2023', status: 'Inactivo', imageUrl: '' },
  { id: 'PT-2055', name: 'Pompon', species: 'Exótico', breed: 'Conejo Angora', owner: 'Ana Lopez', ownerContact: 'ana.l@email.com', ownerEmail: '', lastVisit: '01 Nov 2023', status: 'Activo', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAS7VurlAj88sJIdLgJbEx9ihYcoylDBaO29SEYIClYw7ff0vl-mP58zRv31ab3TQozJ5xaBTvjDJCDwhAKNOwRG_c8aPTPkpqfadxQm6azkOY4QfVEADdqlL1YjwMtuu4pJ2kasB8MjqXeePWiHopK7K_Y66c5QjiSbDfRf_z4SZOkKb5pe0KeK6x2EmpV-SVIveDmbXiwj27xRnZIG2pAK1W0ch1FQUS_kR_7i2aKtYBj6Uk4RZIPMP0HZ86lD9r-IQIcZKX-2Y' },
  { id: 'PT-2062', name: 'Blue', species: 'Ave', breed: 'Guacamayo', owner: 'Roberto Sanchez', ownerContact: '+34 655 444 333', ownerEmail: '', lastVisit: '15 Nov 2023', status: 'Activo', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-B5TqpzeEYTkyBnocw6K_TEQArqDix0bSRggkuhp6WlVTLcLeRjDxwsz-CdpPpNHEns_IW-SIAEemtUA3RxtEo7V8TSnMy1SLm2LAChXCb8o-6G1TwVCyaEh0WutXERYURn_WXk66a2cWNjgC2YhwiDXam9ufkqdOSB9g_HOCa1ogw9OTGO1cFGuXpdh9WNFcKTm9hmbD83dnzKt2ABR2TaOhAtsktbof8yUF2H1z-s5ZqVs2abgr7cE7zn--_DztsVuoakdSs-M' },
];

const Patients: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-6 pb-20">
      {/* Page Heading & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Gestión de Pacientes</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Administra el historial y la información de todas las mascotas registradas.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg shadow-sm shadow-primary/30 transition-all active:scale-95 font-medium text-sm">
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>Nuevo Paciente</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white dark:bg-[#1e293b] p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        {/* Search Bar */}
        <div className="relative w-full md:flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input 
            className="block w-full pl-10 pr-3 py-2.5 border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition-shadow" 
            placeholder="Buscar por nombre de mascota, dueño o ID..." 
            type="text" 
          />
        </div>
        {/* Filters */}
        <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <select className="form-select pl-3 pr-10 py-2.5 border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm focus:ring-primary focus:border-primary cursor-pointer min-w-[140px]">
            <option>Todas las especies</option>
            <option>Perros</option>
            <option>Gatos</option>
            <option>Aves</option>
            <option>Exóticos</option>
          </select>
          <select className="form-select pl-3 pr-10 py-2.5 border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm focus:ring-primary focus:border-primary cursor-pointer min-w-[140px]">
            <option>Estado: Todos</option>
            <option>Activo</option>
            <option>Inactivo</option>
            <option>En Tratamiento</option>
          </select>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-[#1e293b] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider" scope="col">Mascota</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider" scope="col">Dueño</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider" scope="col">Especie / Raza</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider" scope="col">Última Visita</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider" scope="col">Estado</th>
                <th className="relative px-6 py-4" scope="col">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-[#1e293b] divide-y divide-slate-200 dark:divide-slate-700">
              {PATIENTS_DATA.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        {patient.imageUrl ? (
                           <div className="h-10 w-10 rounded-full bg-cover bg-center border border-slate-100 dark:border-slate-700" style={{ backgroundImage: `url('${patient.imageUrl}')` }}></div>
                        ) : (
                          <div className="h-10 w-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 font-bold">
                             {patient.name[0]}
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-slate-900 dark:text-white">{patient.name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">ID: #{patient.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 dark:text-white">{patient.owner}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{patient.ownerContact}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 dark:text-white">{patient.species}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{patient.breed}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                    {patient.lastVisit}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${patient.status === 'Activo' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : ''}
                      ${patient.status === 'En Tratamiento' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' : ''}
                      ${patient.status === 'Inactivo' ? 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300' : ''}
                    `}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-slate-400 hover:text-primary dark:hover:text-primary transition-colors p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="bg-white dark:bg-[#1e293b] px-4 py-3 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 sm:px-6">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-700 dark:text-slate-400">
                Mostrando <span className="font-medium">1</span> a <span class="font-medium">5</span> de <span class="font-medium">97</span> resultados
              </p>
            </div>
            <div>
              <nav aria-label="Pagination" className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700">
                  <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                </button>
                <button aria-current="page" className="z-10 bg-primary/10 border-primary text-primary relative inline-flex items-center px-4 py-2 border text-sm font-medium">1</button>
                <button className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 relative inline-flex items-center px-4 py-2 border text-sm font-medium">2</button>
                <button className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hidden md:inline-flex relative items-center px-4 py-2 border text-sm font-medium">3</button>
                <span className="relative inline-flex items-center px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-400">...</span>
                <button className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 relative inline-flex items-center px-4 py-2 border text-sm font-medium">10</button>
                <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700">
                  <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Patients;