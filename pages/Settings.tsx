import React from 'react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto pb-24">
      {/* Page Heading */}
      <div className="mb-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">Configurações</h1>
          <p className="text-[#5f758c] dark:text-[#a0aec0] text-base font-normal">Gerencie as informações da clínica, usuários e cobrança em um só lugar.</p>
        </div>
      </div>

      {/* General Settings Section */}
      <section className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2d3748] overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-[#e5e7eb] dark:border-[#2d3748] flex justify-between items-center bg-white dark:bg-[#1a202c]">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined">storefront</span>
            </div>
            <h2 className="text-[#111418] dark:text-white text-xl font-bold">Informações Gerais</h2>
          </div>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Logo Upload */}
          <div className="md:col-span-2 flex items-center gap-6 pb-4 border-b border-[#f0f2f5] dark:border-[#2d3748]">
            <div className="relative group">
              <div className="size-24 rounded-xl bg-[#f0f2f5] dark:bg-[#2d3748] flex items-center justify-center border-2 border-dashed border-[#dbe0e6] dark:border-[#4a5568] overflow-hidden">
                <span className="material-symbols-outlined text-[#9ca3af] text-4xl">add_photo_alternate</span>
              </div>
              <button className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-1.5 shadow-md hover:bg-primary/90 transition-colors">
                <span className="material-symbols-outlined text-sm font-bold">edit</span>
              </button>
            </div>
            <div className="flex flex-col">
              <h3 className="text-base font-semibold text-[#111418] dark:text-white">Logotipo da Clínica</h3>
              <p className="text-sm text-[#5f758c] dark:text-[#a0aec0] mb-2">Recomendado: 500x500px, PNG ou JPG.</p>
              <button className="text-sm text-primary font-medium hover:underline self-start">Carregar nova imagem</button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#111418] dark:text-white text-sm font-semibold">Nome da Clínica</label>
            <input className="w-full rounded-lg border border-[#dbe0e6] dark:border-[#4a5568] bg-white dark:bg-[#2d3748] px-4 h-11 text-[#111418] dark:text-white text-sm placeholder:text-[#5f758c] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Ex: Clínica Veterinária São Francisco" type="text" defaultValue="VetCare Clinic Center" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#111418] dark:text-white text-sm font-semibold">CNPJ / Tax ID</label>
            <input className="w-full rounded-lg border border-[#dbe0e6] dark:border-[#4a5568] bg-white dark:bg-[#2d3748] px-4 h-11 text-[#111418] dark:text-white text-sm placeholder:text-[#5f758c] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="text" defaultValue="12.345.678/0001-90" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#111418] dark:text-white text-sm font-semibold">Email de Contato</label>
            <input className="w-full rounded-lg border border-[#dbe0e6] dark:border-[#4a5568] bg-white dark:bg-[#2d3748] px-4 h-11 text-[#111418] dark:text-white text-sm placeholder:text-[#5f758c] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="email" defaultValue="contato@vetcare.com" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#111418] dark:text-white text-sm font-semibold">Telefone</label>
            <input className="w-full rounded-lg border border-[#dbe0e6] dark:border-[#4a5568] bg-white dark:bg-[#2d3748] px-4 h-11 text-[#111418] dark:text-white text-sm placeholder:text-[#5f758c] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="tel" defaultValue="(11) 98765-4321" />
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-[#111418] dark:text-white text-sm font-semibold">Endereço Completo</label>
            <input className="w-full rounded-lg border border-[#dbe0e6] dark:border-[#4a5568] bg-white dark:bg-[#2d3748] px-4 h-11 text-[#111418] dark:text-white text-sm placeholder:text-[#5f758c] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="text" defaultValue="Av. Paulista, 1000 - Bela Vista, São Paulo - SP" />
          </div>
        </div>
      </section>

      {/* Operating Hours & Toggles Section */}
      <section className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2d3748] overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-[#e5e7eb] dark:border-[#2d3748]">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined">schedule</span>
            </div>
            <h2 className="text-[#111418] dark:text-white text-xl font-bold">Horário de Funcionamento</h2>
          </div>
        </div>
        <div className="p-6">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between p-4 bg-[#f8f9fa] dark:bg-[#2d3748] rounded-lg border border-[#e5e7eb] dark:border-[#4a5568]">
              <div className="flex flex-col">
                <span className="text-[#111418] dark:text-white font-semibold">Aberto aos Fins de Semana</span>
                <span className="text-sm text-[#5f758c] dark:text-[#a0aec0]">Permitir agendamentos aos sábados e domingos.</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input defaultChecked className="sr-only peer" type="checkbox" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-[#111418] dark:text-white text-sm font-semibold">Horário de Abertura (Seg-Sex)</label>
                <div className="relative">
                  <input className="w-full rounded-lg border border-[#dbe0e6] dark:border-[#4a5568] bg-white dark:bg-[#2d3748] px-4 h-11 text-[#111418] dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="time" defaultValue="08:00" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[#111418] dark:text-white text-sm font-semibold">Horário de Fechamento (Seg-Sex)</label>
                <div className="relative">
                  <input className="w-full rounded-lg border border-[#dbe0e6] dark:border-[#4a5568] bg-white dark:bg-[#2d3748] px-4 h-11 text-[#111418] dark:text-white text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="time" defaultValue="18:00" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Management Section */}
      <section className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2d3748] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#e5e7eb] dark:border-[#2d3748] flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined">manage_accounts</span>
            </div>
            <h2 className="text-[#111418] dark:text-white text-xl font-bold">Gerenciamento de Usuários</h2>
          </div>
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Adicionar Usuário
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[#111418] dark:text-white">
            <thead className="bg-[#f8f9fa] dark:bg-[#2d3748] text-[#5f758c] dark:text-[#a0aec0] font-semibold uppercase text-xs">
              <tr>
                <th className="px-6 py-4">Nome</th>
                <th className="px-6 py-4">Função</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb] dark:divide-[#4a5568]">
              {/* User 1 */}
              <tr className="hover:bg-[#f8f9fa] dark:hover:bg-[#2d3748] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB58YA3PUF-sV_GDnxfPzw23Y-vnvBtiDSE0lJ2d1cqidiIeWLLmTBm4mspRCvrHuIQH4OJjM4fXPamR5Wnn0OXYtT7Fpg3nkGnEF1e5Sec1uIKWLP0SbyyY7NLtL1J7r8RLfNnq1_rkvRnpt8enEBQm1LZz9W_F-z7dNbLZ-W9F52mWf0BxihjQUdeGEcgiTkeMP5JCgsB9uJEf9cW3p-NehSwkj_d5WgplJGhUv0AafMK8Yq0LxF-KxEx2Wp3sg5Afzmkec9pzCU")' }}></div>
                    <div className="font-medium">Dr. Ana Silva</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-[#5f758c] dark:text-[#a0aec0]">Veterinária Chefe</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">Ativo</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-[#5f758c] hover:text-primary dark:text-[#a0aec0] dark:hover:text-primary transition-colors mx-1">
                    <span className="material-symbols-outlined text-[20px]">edit</span>
                  </button>
                  <button className="text-[#5f758c] hover:text-red-600 dark:text-[#a0aec0] dark:hover:text-red-400 transition-colors mx-1">
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </td>
              </tr>
              {/* User 2 */}
              <tr className="hover:bg-[#f8f9fa] dark:hover:bg-[#2d3748] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBjPe1zJjNPAeTF76y6S5uojC8zbunK_pF90jQXXm-xJwShjbxaUuBHiO74LG2OZEu5-3vmiVaz-sZe_DhojCUpBfv9lz2dgghMWDYbI-1di3PpUkJz-GDhpCxW0bfBCOsbMPZ8IpX2satcfm7fSlC_plihDYVYKW6m_8HmKocnTfg4pILIupFEGHbcqG6FRXUPqggl-jO0RBUgEfWyJBzDD8KSpOJ81rFF_nU4wn_ONdORYCvp3mLbMiqtHzqiIqfuG7TgaOrQ5Qg")' }}></div>
                    <div className="font-medium">Carlos Mendez</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-[#5f758c] dark:text-[#a0aec0]">Recepcionista</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">Ativo</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-[#5f758c] hover:text-primary dark:text-[#a0aec0] dark:hover:text-primary transition-colors mx-1">
                    <span className="material-symbols-outlined text-[20px]">edit</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Sticky Action Footer */}
      <div className="fixed bottom-0 left-0 md:left-[260px] right-0 p-4 bg-white/80 dark:bg-[#1a202c]/90 backdrop-blur-md border-t border-[#e5e7eb] dark:border-[#2d3748] flex justify-end gap-4 z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button className="px-6 py-2.5 rounded-lg border border-[#dbe0e6] dark:border-[#4a5568] text-[#111418] dark:text-white font-bold text-sm bg-white dark:bg-[#2d3748] hover:bg-[#f0f2f5] dark:hover:bg-[#4a5568] transition-colors">
          Cancelar
        </button>
        <button className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold text-sm shadow-md shadow-primary/20 transition-all flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">save</span>
          Salvar Alterações
        </button>
      </div>
    </div>
  );
};

export default Settings;