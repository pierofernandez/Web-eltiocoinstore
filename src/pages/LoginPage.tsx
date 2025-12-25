import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useLogin, useUser } from '../hooks';
import { Loader } from '../components/shared/Loader';
import { FiEye, FiEyeOff, FiMail, FiLock } from 'react-icons/fi';
import { Logo } from '../components/shared/Logo';
import Aos from 'aos';

export const LoginPage = () => {
	useEffect(() => {
		Aos.init({
			duration: 800,
			easing: 'ease-out-cubic',
			once: true
		});
	}, []);

	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);

	const { mutate, isPending } = useLogin();
	const { session, isLoading } = useUser();

	const onLogin = (e: React.FormEvent) => {
		e.preventDefault();
		mutate({ email, password });
	};

	if (isLoading) return <Loader />;
	if (session) return <Navigate to='/' />;

	return (
		<div className='min-h-[85vh] flex flex-col items-center justify-center p-4 relative'>
			{/* Scanline overlay effect */}
			<div className='absolute inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]' />

			{/* Glowing backgrounds */}
			<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gaming-primary/5 rounded-full blur-[120px] pointer-events-none' />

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
						<h1 className='text-4xl font-black text-white font-orbitron uppercase tracking-tighter'>
							Login
						</h1>
					</div>
				</div>

				{/* Main Card */}
				<div className='bg-gaming-dark/80 backdrop-blur-md border border-white/5 rounded-none p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden group'>
					{/* Corner Accents */}
					<div className='absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gaming-primary/40 group-hover:border-gaming-primary transition-colors duration-500'></div>
					<div className='absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gaming-primary/40 group-hover:border-gaming-primary transition-colors duration-500'></div>

					{isPending ? (
						<div className='flex flex-col items-center justify-center py-16 space-y-6'>
							<div className='relative'>
								<div className='w-16 h-16 border-4 border-gaming-primary/20 border-t-gaming-primary rounded-full animate-spin'></div>
								<div className='absolute inset-0 flex items-center justify-center'>
									<div className='w-8 h-8 bg-gaming-primary/10 rounded-full animate-pulse'></div>
								</div>
							</div>
							<p className='text-gaming-primary font-orbitron text-xs tracking-[0.2em] uppercase animate-pulse'>Synchronizing...</p>
						</div>
					) : (
						<form className='space-y-6' onSubmit={onLogin}>
							{/* Input Fields */}
							<div className='space-y-4'>
								<div className='relative'>
									<FiMail className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' size={18} />
									<input
										type='email'
										placeholder='CORREO ELECTRÓNICO'
										className='w-full bg-white/[0.03] border border-white/10 text-white pl-12 pr-4 py-4 rounded-none focus:outline-none focus:border-gaming-primary/50 focus:bg-white/[0.05] transition-all font-orbitron text-xs tracking-wider placeholder:text-gray-600'
										value={email}
										onChange={e => setEmail(e.target.value)}
										required
									/>
								</div>

								<div className='relative'>
									<FiLock className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' size={18} />
									<input
										type={showPassword ? 'text' : 'password'}
										placeholder='CONTRASEÑA'
										className='w-full bg-white/[0.03] border border-white/10 text-white pl-12 pr-12 py-4 rounded-none focus:outline-none focus:border-gaming-primary/50 focus:bg-white/[0.05] transition-all font-orbitron text-xs tracking-wider placeholder:text-gray-600'
										value={password}
										onChange={e => setPassword(e.target.value)}
										required
									/>
									<button
										type='button'
										onClick={() => setShowPassword(!showPassword)}
										className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gaming-primary transition-colors'
									>
										{showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
									</button>
								</div>
							</div>

							<div className='flex justify-end mt-2'>
								<Link
									to='/forgot-password'
									className='text-[10px] font-orbitron uppercase tracking-widest text-gray-500 hover:text-gaming-primary transition-colors'
								>
									¿Perdiste tu clave?
								</Link>
							</div>

							<button
								type='submit'
								className='w-full bg-transparent border-2 border-gaming-primary text-gaming-primary font-black font-orbitron uppercase tracking-[0.2em] text-xs py-4 rounded-none hover:bg-gaming-primary hover:text-gaming-dark transition-all duration-300 shadow-[0_0_15px_rgba(112,244,104,0.1)] hover:shadow-[0_0_25px_rgba(112,244,104,0.3)] active:scale-95'
							>
								Inicializar Sesión
							</button>
						</form>
					)}
				</div>

				{/* Footer Links */}
				<div className='mt-8 text-center space-y-4'>
					<p className='text-gray-500 font-rajdhani text-lg font-medium'>
						¿Sin credenciales de acceso?
						<Link to='/register' className='text-white font-bold ml-2 hover:text-gaming-primary transition-colors border-b border-white/20 hover:border-gaming-primary pb-0.5'>
							Crear Cuenta
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
};
