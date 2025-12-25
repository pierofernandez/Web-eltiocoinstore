import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
	HiOutlineSearch,
} from 'react-icons/hi';
import { GiShoppingCart } from 'react-icons/gi';
import { PiUserLight } from 'react-icons/pi';
import { FaBarsStaggered } from 'react-icons/fa6';
import { IoMdClose } from 'react-icons/io';
import { Logo } from './Logo';
import { useGlobalStore } from '../../store/global.store';
import { useCartStore } from '../../store/cart.store';
import { useCustomer, useUser } from '../../hooks';
import { LuLoaderCircle } from 'react-icons/lu';
import { CurrencySelector } from './CurrencySelector';
import { searchProducts } from '../../actions';
import { Product } from '../interfaces';
import { useCurrencyStore } from '../../store/currency.store';
import { formatPrice } from '../../helpers';

export const Navbar = () => {
	const [isSearchExpanded, setIsSearchExpanded] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');
	const [searchResults, setSearchResults] = useState<Product[]>([]);
	const [isSearching, setIsSearching] = useState(false);

	const dropdownRef = useRef<HTMLDivElement>(null);
	const navigate = useNavigate();

	const openSheet = useGlobalStore(state => state.openSheet);
	const { currency, rates, baseCurrency } = useCurrencyStore();

	const totalItemsInCart = useCartStore(
		state => state.totalItemsInCart
	);

	const setActiveNavMobile = useGlobalStore(
		state => state.setActiveNavMobile
	);

	const { session, isLoading: sessionLoading } = useUser();

	const userId = session?.user.id;
	const { data: customer, isLoading: customerLoading } = useCustomer(userId!);

	// Manejar búsqueda
	useEffect(() => {
		const delayDebounceFn = setTimeout(async () => {
			if (searchTerm.trim().length >= 2) {
				setIsSearching(true);
				try {
					const products = await searchProducts(searchTerm);
					setSearchResults(products || []);
				} catch (error) {
					console.error("Search error:", error);
				} finally {
					setIsSearching(false);
				}
			} else {
				setSearchResults([]);
			}
		}, 300);

		return () => clearTimeout(delayDebounceFn);
	}, [searchTerm]);

	// Cerrar al hacer click fuera
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setSearchTerm('');
				setSearchResults([]);
				// No cerramos el input si el click fue en el botón de búsqueda
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const handleNavigate = (path: string) => {
		navigate(path);
		setIsSearchExpanded(false);
		setSearchTerm('');
		setSearchResults([]);
	};

	return (
		<div>
			{/* Header principal */}
			<header className='bg-gaming-dark/95 backdrop-blur-md text-white px-4 sm:px-5 lg:px-12 pt-3 sm:pt-4 pb-2 border-b border-white/10 flex flex-col items-center sticky top-0 z-50'>
				<div className='w-full flex justify-between items-center mb-3 h-12 relative'>

					{/* Logo y Hamburger */}
					<div className={`flex items-center gap-4 transition-all duration-300 ${isSearchExpanded ? 'opacity-0 invisible w-0' : 'opacity-100 visible'}`}>
						<button
							className='p-2 hover:bg-white/5 rounded-full transition'
							onClick={() => setActiveNavMobile(true)}
						>
							<FaBarsStaggered size={22} className="hover:text-gaming-primary transition" />
						</button>
						<Logo />
					</div>

					{/* Buscador expandible (NIKE STYLE) */}
					<div className={`hidden sm:flex flex-1 justify-center transition-all duration-500 ease-in-out absolute left-1/2 -translate-x-1/2 z-20 ${isSearchExpanded ? 'w-[95vw] sm:w-full max-w-2xl opacity-100 visible' : 'w-0 opacity-0 invisible overflow-hidden'}`}>
						<div className="w-full relative" ref={dropdownRef}>
							<div className="flex items-center bg-gaming-card border border-white/10 rounded-full px-5 py-2.5 w-full hover:ring-1 hover:ring-gaming-primary/50 transition duration-300">
								<HiOutlineSearch size={22} className="text-zinc-400 mr-3" />
								<input
									type="text"
									placeholder="¿Qué estás buscando?"
									className="bg-transparent w-full text-white placeholder-zinc-500 focus:outline-none font-rajdhani text-lg"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									autoFocus={isSearchExpanded}
								/>
								{isSearching && <LuLoaderCircle size={20} className="animate-spin text-gaming-primary ml-2" />}
								{searchTerm && (
									<button onClick={() => setSearchTerm('')} className="ml-2 text-zinc-500 hover:text-white">
										<IoMdClose size={20} />
									</button>
								)}
							</div>

							{/* Dropdown de Resultados */}
							{(searchTerm.length >= 2 || (isSearchExpanded && searchResults.length > 0)) && (
								<div className="absolute top-full mt-2 left-0 w-full bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
									<div className="max-h-[60vh] overflow-y-auto custom-scrollbar p-4">
										{searchResults.length > 0 ? (
											<div className="grid grid-cols-1 gap-2">
												{searchResults.map((product) => (
													<button
														key={product.id}
														onClick={() => handleNavigate(`/monedas/${product.slug}`)}
														className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition group text-left border border-transparent hover:border-white/5"
													>
														<div className="w-16 h-16 bg-black/40 rounded-lg p-2 shrink-0 border border-white/5">
															<img
																src={product.images?.[0] || '/placeholder.png'}
																alt={product.name}
																className="w-full h-full object-contain"
															/>
														</div>
														<div>
															<h4 className="font-bold text-white group-hover:text-gaming-primary transition font-orbitron text-sm">
																{product.name}
															</h4>
															<p className="text-xs text-zinc-400 capitalize mb-1">
																{product.variants?.[0]?.color_name}
															</p>
															<span className="text-gaming-primary font-bold text-sm">
																{formatPrice(product.variants?.[0]?.price || 0, currency, rates, baseCurrency)}
															</span>
														</div>
													</button>
												))}
											</div>
										) : !isSearching && searchTerm.length >= 2 ? (
											<div className="py-8 text-center text-zinc-500">
												<p className="font-rajdhani">No se encontraron productos para "<span className="text-white">{searchTerm}</span>"</p>
											</div>
										) : null}
									</div>

									{searchResults.length > 0 && (
										<div className="p-3 bg-black/20 border-t border-white/5 text-center">
											<span className="text-xs text-zinc-500 font-rajdhani uppercase tracking-widest">Presiona enter para ver todos los resultados</span>
										</div>
									)}
								</div>
							)}
						</div>
					</div>

					{/* Acciones Derecha */}
					<div className={`flex items-center gap-2 sm:gap-4 ml-auto transition-all duration-300 ${isSearchExpanded ? 'mr-0' : ''}`}>
						{/* Toggle Búsqueda */}
						<button
							className='p-2 hover:bg-white/5 rounded-full transition relative z-30'
							onClick={() => {
								if (window.innerWidth >= 640) {
									setIsSearchExpanded(!isSearchExpanded);
									if (isSearchExpanded) {
										setSearchTerm('');
										setSearchResults([]);
									}
								} else {
									openSheet('search');
								}
							}}
						>
							{isSearchExpanded ? (
								<IoMdClose size={24} className="text-gaming-primary animate-in fade-in zoom-in duration-300" />
							) : (
								<HiOutlineSearch size={22} className="hover:text-gaming-primary transition" />
							)}
						</button>

						{/* Perfil, Moneda, Carrito */}
						<div className={`flex items-center gap-2 sm:gap-4 transition-all duration-300 ${isSearchExpanded ? 'scale-0 opacity-0 w-0 pointer-events-none' : 'opacity-100 scale-100'}`}>
							{sessionLoading ? (
								<LuLoaderCircle className='animate-spin text-gaming-primary' size={24} />
							) : session ? (
								<Link
									to='/account'
									className='w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gaming-card text-gaming-primary grid place-items-center font-bold font-orbitron border border-white/10 hover:border-gaming-primary transition text-sm sm:text-base shrink-0 overflow-hidden'
								>
									{customer?.full_name ? (
										customer.full_name[0].toUpperCase()
									) : customerLoading ? (
										<div className="w-1/2 h-1/2 border-2 border-gaming-primary/30 border-t-gaming-primary rounded-full animate-spin" />
									) : (
										(session?.user?.email?.[0] || 'U').toUpperCase()
									)}
								</Link>
							) : (
								<Link to='/login' className="p-2 hover:bg-white/5 rounded-full transition shrink-0">
									<PiUserLight size={22} className="hover:text-gaming-primary transition" />
								</Link>
							)}

							<div className='max-w-[120px] sm:max-w-none shrink-0'>
								<CurrencySelector />
							</div>

							<button
								className='relative p-2 hover:bg-white/5 rounded-full transition shrink-0'
								onClick={() => openSheet('cart')}
							>
								<span className='absolute top-0 right-0 w-5 h-5 bg-gaming-primary text-gaming-dark text-[10px] rounded-full grid place-items-center font-bold font-orbitron border-2 border-gaming-dark'>
									{totalItemsInCart}
								</span>
								<GiShoppingCart size={22} className="hover:text-gaming-primary transition" />
							</button>
						</div>
					</div>
				</div>
			</header>
		</div>
	);
};