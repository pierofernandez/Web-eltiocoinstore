import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, Navigate } from 'react-router-dom';
import { useRegister, useUser } from '../hooks';
import { LuEye, LuEyeOff } from 'react-icons/lu';
import { FiMail, FiLock, FiUser, FiPhone } from 'react-icons/fi';
import { Loader } from '../components/shared/Loader';
import { Logo } from '../components/shared/Logo';
import {
	UserRegisterFormValues,
	userRegisterSchema,
} from '../lib/validators';
import { useState, useEffect } from 'react';
import Aos from 'aos';

export const RegisterPage = () => {
	useEffect(() => {
		Aos.init({
			duration: 800,
			easing: 'ease-out-cubic',
			once: true
		});
	}, []);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<UserRegisterFormValues>({
		defaultValues: {
			fullName: '',
			email: '',
			password: '',
			phone: '',
		},
		resolver: zodResolver(userRegisterSchema),
	});

	const { mutate, isPending } = useRegister();
	const { session, isLoading } = useUser();

	const [showPassword, setShowPassword] = useState(false);

	const onRegister = handleSubmit(data => {
		const { email, password, fullName, phone } = data;
		mutate({ email, password, fullName, phone });
	});

	if (isLoading) return <Loader />;
	if (session) return <Navigate to='/' />;

	return (
		<div className='min-h-screen flex flex-col items-center justify-start py-12 px-4 relative overflow-hidden'>
			{/* Scanline overlay effect */}
			<div className='absolute inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]' />

			<div
				className='w-full max-w-[480px] relative'
				data-aos='fade-up'
			>
				{/* Top Branding */}
				<div className='flex flex-col items-center mb-8'>
					<div className='mb-4 transform hover:scale-110 transition-transform duration-500'>
						<Logo />
					</div>
					<div className='text-center space-y-1'>
						<h1 className='text-3xl font-black text-white font-orbitron uppercase tracking-tighter'>
							Registro <span className='text-gaming-primary'>Nuevo</span>
						</h1>
						<p className='text-gray-500 font-orbitron text-[9px] uppercase tracking-[0.3em]'>Crea un perfil seguro</p>
					</div>
				</div>

				{/* Main Card */}
				<div className='bg-gaming-dark/80 backdrop-blur-md border border-white/5 rounded-none p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden group'>
					<div className='absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gaming-primary/40 group-hover:border-gaming-primary transition-colors duration-500'></div>
					<div className='absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gaming-primary/40 group-hover:border-gaming-primary transition-colors duration-500'></div>

					{isPending ? (
						<div className='flex flex-col items-center justify-center py-16 space-y-6'>
							<div className='relative'>
								<div className='w-14 h-14 border-4 border-gaming-primary/20 border-t-gaming-primary rounded-full animate-spin'></div>
							</div>
							<p className='text-gaming-primary font-orbitron text-[10px] tracking-[0.2em] uppercase animate-pulse'>Uploading Data...</p>
						</div>
					) : (
						<form className='space-y-4' onSubmit={onRegister}>
							<div className='space-y-4'>
								{/* Full Name */}
								<div className='space-y-1'>
									<div className='relative'>
										<FiUser className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' size={16} />
										<input
											type='text'
											placeholder='NOMBRE COMPLETO'
											className='w-full bg-white/[0.03] border border-white/10 text-white pl-11 pr-4 py-3.5 rounded-none focus:outline-none focus:border-gaming-primary/50 focus:bg-white/[0.05] transition-all font-orbitron text-[10px] tracking-wider placeholder:text-gray-600'
											{...register('fullName')}
										/>
									</div>
									{errors.fullName && <p className='text-[10px] text-red-500 font-orbitron mt-1 ml-1 uppercase'>{errors.fullName.message}</p>}
								</div>

								{/* Phone */}
								<div className='space-y-1'>
									<div className='relative'>
										<FiPhone className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' size={16} />
										<input
											type='text'
											placeholder='NÚMERO DE CELULAR'
											className='w-full bg-white/[0.03] border border-white/10 text-white pl-11 pr-4 py-3.5 rounded-none focus:outline-none focus:border-gaming-primary/50 focus:bg-white/[0.05] transition-all font-orbitron text-[10px] tracking-wider placeholder:text-gray-600'
											{...register('phone')}
										/>
									</div>
									{errors.phone && <p className='text-[10px] text-red-500 font-orbitron mt-1 ml-1 uppercase'>{errors.phone.message}</p>}
								</div>

								{/* Email */}
								<div className='space-y-1'>
									<div className='relative'>
										<FiMail className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' size={16} />
										<input
											type='email'
											placeholder='CORREO ELECTRÓNICO'
											className='w-full bg-white/[0.03] border border-white/10 text-white pl-11 pr-4 py-3.5 rounded-none focus:outline-none focus:border-gaming-primary/50 focus:bg-white/[0.05] transition-all font-orbitron text-[10px] tracking-wider placeholder:text-gray-600'
											{...register('email')}
										/>
									</div>
									{errors.email && <p className='text-[10px] text-red-500 font-orbitron mt-1 ml-1 uppercase'>{errors.email.message}</p>}
								</div>

								{/* Password */}
								<div className='space-y-1'>
									<div className='relative'>
										<FiLock className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' size={16} />
										<input
											type={showPassword ? 'text' : 'password'}
											placeholder='CONTRASEÑA'
											className='w-full bg-white/[0.03] border border-white/10 text-white pl-11 pr-12 py-3.5 rounded-none focus:outline-none focus:border-gaming-primary/50 focus:bg-white/[0.05] transition-all font-orbitron text-[10px] tracking-wider placeholder:text-gray-600'
											{...register('password')}
										/>
										<button
											type='button'
											onClick={() => setShowPassword(prev => !prev)}
											className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gaming-primary transition-colors'
										>
											{showPassword ? <LuEyeOff size={18} /> : <LuEye size={18} />}
										</button>
									</div>
									{errors.password && <p className='text-[10px] text-red-500 font-orbitron mt-1 ml-1 uppercase'>{errors.password.message}</p>}
								</div>
							</div>

							<button className='w-full bg-transparent border-2 border-gaming-primary text-gaming-primary font-black font-orbitron uppercase tracking-[0.2em] text-[10px] py-4 rounded-none hover:bg-gaming-primary hover:text-gaming-dark transition-all duration-300 shadow-[0_0_15px_rgba(112,244,104,0.1)] hover:shadow-[0_0_25px_rgba(112,244,104,0.3)] mt-6'>
								Finalizar Registro
							</button>
						</form>
					)}
				</div>

				<div className='mt-8 flex flex-col items-center gap-6'>
					<p className='text-gray-500 font-rajdhani text-lg font-medium'>
						¿Ya eres parte del equipo?
						<Link to='/login' className='text-white font-bold ml-2 hover:text-gaming-primary transition-colors border-b border-white/20 hover:border-gaming-primary pb-0.5'>
							Log In
						</Link>
					</p>

				</div>
			</div>
		</div>
	);
};