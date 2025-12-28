import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

interface AppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        patientName: '',
        patientType: '',
        time: '',
        reason: '',
        doctor: '',
        status: 'Pending'
    });

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Pick a random pet image for now since we don't have upload implemented here
            const randomImage = `https://lh3.googleusercontent.com/aida-public/AB6AXuBglVAAAGFIiAyCOw2r1F2A5BpLo_QFSLT_N33nX1gD-BC506ajKZ2ikw7mp6eJYai-2GQF-kdvyS5f0aaCpYKRZSzdwFF8KU3G0rqiI3jN7ZQs9HuCNW85RV6zQPiFo1lrCPc_8Q1PWvxokzK_hQZgT-yUEA5WY_SC5E3L3USyUNi_hgKxRlgXZoXboMcfPUTNBDimHfaum8VAzOLn5VlVO6SBJWmFItcI-2xX7KClLzRvO1UdXXuoGMFOOPQf_FX_Gq28gXcx-xs`;

            const { error } = await supabase.from('appointments').insert([
                {
                    patient_name: formData.patientName,
                    patient_type: formData.patientType,
                    time: formData.time,
                    reason: formData.reason,
                    doctor: formData.doctor,
                    status: formData.status,
                    image_url: randomImage
                }
            ]);

            if (error) throw error;

            onSuccess();
            onClose();
            // Reset form
            setFormData({
                patientName: '',
                patientType: '',
                time: '',
                reason: '',
                doctor: '',
                status: 'Pending'
            });
        } catch (error) {
            console.error('Error creating appointment:', error);
            alert('Erro ao criar agendamento');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#1a2d] p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-[#0f172a] dark:text-white">Novo Agendamento</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-[#2a3441] rounded-full text-[#64748b] transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Paciente</label>
                            <input
                                required
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                placeholder="Nome do Pet"
                                value={formData.patientName}
                                onChange={e => setFormData({ ...formData, patientName: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Espécie/Raça</label>
                            <input
                                required
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                placeholder="Ex: Cão Golden"
                                value={formData.patientType}
                                onChange={e => setFormData({ ...formData, patientType: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Horário</label>
                            <input
                                required
                                type="time"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                value={formData.time}
                                onChange={e => setFormData({ ...formData, time: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Veterinário</label>
                            <select
                                required
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                value={formData.doctor}
                                onChange={e => setFormData({ ...formData, doctor: e.target.value })}
                            >
                                <option value="">Selecione...</option>
                                <option value="Dr. Sarah">Dr. Sarah</option>
                                <option value="Dr. Smith">Dr. Smith</option>
                                <option value="Dr. Lee">Dr. Lee</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Motivo</label>
                        <input
                            required
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                            placeholder="Ex: Vacinação, Consulta..."
                            value={formData.reason}
                            onChange={e => setFormData({ ...formData, reason: e.target.value })}
                        />
                    </div>

                    <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 rounded-lg bg-primary text-sm font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all disabled:opacity-70"
                        >
                            {loading ? 'Salvando...' : 'Agendar'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AppointmentModal;
