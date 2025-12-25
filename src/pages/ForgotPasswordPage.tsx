import { useState, useEffect } from 'react';
import { supabase } from '../supabase/client';
import { FiMail, FiArrowLeft, FiSend } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { Logo } from '../components/shared/Logo';
import Aos from 'aos';

export const ForgotPasswordPage = () => {
	useEffect(() => {
		Aos.init({
			duration: 800,
			easing: 'ease-out-cubic',
			once: true
		});
	}, []);

	const [email, setEmail] = useState('');
	const [message, setMessage] = useState('');
	const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

	const handleReset = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus('idle');

		const { error } = await supabase.auth.resetPasswordForEmail(email, {
			redirectTo: `${window.location.origin}/update-password`,
		});

		if (error) {
			setMessage('Fallo en la secuencia de recuperación. Verifica el correo.');
			setStatus('error');
		} else {
			setMessage('Protocolo iniciado. Revisa tu bandeja de entrada.');
			setStatus('success');
		}
	};

	return (
		<div className='min-h-[80vh] flex flex-col items-center justify-center p-4 relative'>
			{/* Scanline overlay effect */}
			<div className='absolute inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]' />

			{/* Glowing background */}
			<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-red-500/5 rounded-full blur-[100px] pointer-events-none' />

			<div
				className='w-full max-w-[440px] relative'
				data-aos='fade-up'
			>
				{/* Top Branding */}
				<div className='flex flex-col items-center mb-10'>
					<div className='mb-6 transform hover:scale-110 transition-transform duration-500'>
						<Logo />
					</div>
					<div className='text-center space-y-2'>
						<h1 className='text-3xl font-black text-white font-orbitron uppercase tracking-tighter'>
							Recuperar <span className='text-gaming-primary'>Acceso</span>
						</h1>
						<p className='text-gray-500 font-orbitron text-[9px] uppercase tracking-[0.3em]'>Password Recovery Sequence</p>
					</div>
				</div>

				{/* Main Card */}
				<div className='bg-gaming-dark/80 backdrop-blur-md border border-white/5 rounded-none p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative group'>
					<div className='absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gaming-primary/40 group-hover:border-gaming-primary transition-colors duration-500'></div>
					<div className='absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gaming-primary/40 group-hover:border-gaming-primary transition-colors duration-500'></div>

					<form className='space-y-6' onSubmit={handleReset}>
						<div className='space-y-4'>
							<div className='relative'>
								<FiMail className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' size={18} />
								<input
									type='email'
									placeholder='TU CORREO ELECTRÓNICO'
									className='w-full bg-white/[0.03] border border-white/10 text-white pl-12 pr-4 py-4 rounded-none focus:outline-none focus:border-gaming-primary/50 focus:bg-white/[0.05] transition-all font-orbitron text-xs tracking-wider placeholder:text-gray-600'
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									required
								/>
							</div>
						</div>

						{message && (
							<div className={`p-4 text-[11px] font-orbitron uppercase tracking-widest ${status === 'success' ? 'bg-green-500/10 text-gaming-primary border border-gaming-primary/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
								<p>{message}</p>
							</div>
						)}

						<button className='w-full bg-transparent border-2 border-gaming-primary text-gaming-primary font-black font-orbitron uppercase tracking-[0.2em] text-xs py-4 rounded-none hover:bg-gaming-primary hover:text-gaming-dark transition-all duration-300 shadow-[0_0_15px_rgba(112,244,104,0.1)] group-hover:shadow-[0_0_25px_rgba(112,244,104,0.2)] flex items-center justify-center gap-2'>
							<FiSend size={14} />
							Enviar Enlace
						</button>
					</form>
				</div>

				{/* Footer Links */}
				<div className='mt-8 text-center'>
					<Link
						to='/login'
						className='inline-flex items-center gap-2 text-gray-500 font-orbitron text-[10px] uppercase tracking-[0.2em] hover:text-white transition-colors group'
					>
						<FiArrowLeft className='group-hover:-translate-x-1 transition-transform' />
						Volver al Login
					</Link>
				</div>
			</div>
		</div>
	);
};
