import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isRegistering) {
                const { error, data } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                            avatar_url: '',
                        }
                    }
                });

                if (error) throw error;

                // Check if session is established (auto-confirm enabled) or verification needed
                if (data.session) {
                    navigate('/');
                } else {
                    alert('Cadastro realizado com sucesso! Por favor, verifique seu email para confirmar sua conta antes de fazer login.');
                    setIsRegistering(false); // Switch back to login mode
                }
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                navigate('/');
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#1a242d] p-4 font-display">
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white dark:bg-[#2a3441] shadow-xl border border-[#e2e8f0] dark:border-[#374151]">
                <div className="bg-primary p-8 text-center">
                    <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-sm shadow-lg">
                        <span className="material-symbols-outlined text-4xl">pets</span>
                    </div>
                    <h1 className="text-2xl font-bold text-white">VetCare Pro</h1>
                    <p className="mt-2 text-blue-100">Gerenciamento Veterinário Inteligente</p>
                </div>

                <div className="p-8">
                    <h2 className="mb-6 text-xl font-bold text-slate-800 dark:text-white text-center">
                        {isRegistering ? 'Criar Conta' : 'Bem-vindo de volta'}
                    </h2>

                    {error && (
                        <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600 border border-red-100 dark:bg-red-900/20 dark:text-red-300 dark:border-red-900/30 flex items-start gap-2">
                            <span className="material-symbols-outlined text-lg">error</span>
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleAuth} className="flex flex-col gap-4">
                        {isRegistering && (
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Nome Completo</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">person</span>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                                        placeholder="Seu Nome"
                                        required={isRegistering}
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">mail</span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                                    placeholder="seu@email.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Senha</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">lock</span>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] hover:bg-primary-dark hover:shadow-primary/50 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
                        >
                            {loading ? (
                                <span className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                            ) : (
                                <>
                                    <span>{isRegistering ? 'Cadastrar' : 'Entrar'}</span>
                                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            {isRegistering ? 'Já tem uma conta?' : 'Não tem uma conta?'}{' '}
                            <button
                                onClick={() => setIsRegistering(!isRegistering)}
                                className="font-semibold text-primary hover:text-primary-dark hover:underline focus:outline-none"
                            >
                                {isRegistering ? 'Fazer login' : 'Criar conta'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default Login;
