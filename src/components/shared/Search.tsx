import { useState, FormEvent } from 'react';
import { HiOutlineSearch } from 'react-icons/hi';
import { IoMdClose } from 'react-icons/io';
import { useGlobalStore } from '../../store/global.store';
import { formatPrice } from '../../helpers';
import { searchProducts } from '../../actions';
import { useNavigate } from 'react-router-dom';
import { Product } from '../interfaces';
import { useCurrencyStore } from '../../store/currency.store';

export const Search = () => {
	const [searchTerm, setSearchTerm] = useState('');
	const [searchResults, setSearchResults] = useState<Product[]>([]);
	const { currency, rates, baseCurrency } = useCurrencyStore();

	const closeSheet = useGlobalStore(state => state.closeSheet);

	const navigate = useNavigate();

	const handleSearch = async (e: FormEvent) => {
		e.preventDefault();

		if (searchTerm.trim()) {
			const products = await searchProducts(searchTerm);
			// Asegurar que products sea un array
			setSearchResults(products || []);
		}
	};

	return (
		<div className="h-full flex flex-col bg-gaming-dark text-white font-rajdhani">
			{/* Header de Búsqueda Fix */}
			<div className='py-6 px-6 flex gap-4 items-center border-b border-white/10 bg-zinc-900/80 backdrop-blur-md sticky top-0 z-10'>
				<form
					className='flex gap-3 items-center flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-3 focus-within:ring-1 focus-within:ring-gaming-primary focus-within:border-gaming-primary transition-all'
					onSubmit={handleSearch}
				>
					<HiOutlineSearch className='text-zinc-400' size={22} />
					<input
						type='text'
						placeholder='¿Qué estás buscando?'
						className='outline-none w-full text-sm text-white placeholder-zinc-500 bg-transparent font-rajdhani'
						value={searchTerm}
						onChange={e => setSearchTerm(e.target.value)}
						autoFocus
					/>
				</form>
				<button
					onClick={closeSheet}
					className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
				>
					<IoMdClose size={24} />
				</button>
			</div>

			{/* RESULTADOS DE Busqueda */}
			<div className='flex-1 overflow-y-auto p-5 custom-scrollbar'>
				{searchResults.length > 0 ? (
					<ul className="space-y-3">
						{searchResults.map(product => (
							<li className='group' key={product.id}>
								<button
									className='flex items-center gap-4 w-full p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all text-left'
									onClick={() => {
										navigate(`/monedas/${product.slug}`);
										closeSheet();
									}}
								>
									<div className="w-16 h-16 bg-black/40 rounded-lg p-2 border border-white/5 flex items-center justify-center shrink-0">
										<img
											src={product.images && product.images.length > 0 ? product.images[0] : '/placeholder.png'}
											alt={product.name}
											className='w-full h-full object-contain'
										/>
									</div>

									<div className='flex flex-col gap-1'>
										<p className='text-sm font-bold text-white group-hover:text-gaming-primary transition-colors font-orbitron line-clamp-1'>
											{product.name}
										</p>

										{product.variants && product.variants.length > 0 && (
											<>
												<p className='text-xs text-zinc-400 capitalize'>
													{product.variants[0].color_name}
												</p>
												<p className='text-sm font-bold text-gaming-primary'>
													{formatPrice(product.variants[0].price, currency, rates, baseCurrency)}
												</p>
											</>
										)}
									</div>
								</button>
							</li>
						))}
					</ul>
				) : (
					searchTerm && (
						<div className="flex flex-col items-center justify-center h-48 text-zinc-500 gap-3">
							<HiOutlineSearch size={40} className="opacity-20" />
							<p className='text-sm'>
								No se encontraron resultados para "{searchTerm}"
							</p>
						</div>
					)
				)}

				{!searchTerm && (
					<div className="flex flex-col items-center justify-center h-48 text-zinc-600 gap-3 text-center px-6">
						<p className="text-sm">Escribe el nombre del producto que deseas buscar.</p>
					</div>
				)}
			</div>
		</div>
	);
};