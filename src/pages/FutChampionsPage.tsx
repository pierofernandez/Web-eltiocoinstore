import { useState } from 'react';
import { prepareProducts } from '../helpers';
import { useFilteredProducts } from '../hooks';
import { Pagination } from '../components/shared/Pagination';
import { CardProduct } from '../components/products/CardProduct';
import Aos from "aos";
import 'aos/dist/aos.css';
import { useEffect } from 'react';

export const FutChampionsPage = () => {
	useEffect(() => {
		Aos.init({
			duration: 800,
			easing: 'ease-out-cubic',
			once: true
		});
	}, []);

	const [page, setPage] = useState(1);

	const {
		data: products = [],
		isLoading,
		totalProducts
	} = useFilteredProducts({
		page,
		platforms: ['PS4'],
		category: 'juegos',
		limit: 8,
	});

	// Filtramos solo los productos con name "Monedas" y los ordenamos por precio de menor a mayor
	const preparedProducts = prepareProducts(products)
		.sort((a, b) => a.price - b.price);

	return (
		<>
			<div className="px-4 sm:px-6 lg:px-8 mb-12">
				<div className="max-w-7xl mx-auto">

					{/* Título de la página */}
					<div className="text-center mb-12" data-aos="fade-down">
						<span className="text-gaming-primary font-bold tracking-widest text-sm uppercase mb-3 block">Catálogo Retro & Next Gen</span>
						<h1 className="text-4xl md:text-6xl font-black text-white mb-4 font-orbitron">
							Juegos <span className="text-gaming-primary">PS4</span>
						</h1>
						<div className="h-1.5 w-24 bg-gaming-primary mx-auto rounded-full shadow-[0_0_15px_rgba(112,244,104,0.5)]"></div>
					</div>

					<div className="overflow-hidden">
						{/* Productos */}
						{isLoading ? (
							<div className="flex items-center justify-center h-[400px]">
								<div className="animate-spin h-12 w-12 border-t-2 border-b-2 border-gaming-primary"></div>
							</div>
						) : (
							<div>
								<div
									className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
									data-aos="fade-up"
								>
									{preparedProducts.map((product, idx) => (
										<div
											key={product.id}
											data-aos="fade-up"
											data-aos-delay={idx * 50}
										>
											<CardProduct
												img={product.images[0]}
												name={product.name}
												price={product.price}
												slug={product.slug}
												variants={product.variants}
												colors={product.colors}
											/>
										</div>
									))}
								</div>
							</div>
						)}
					</div>

					{/* Paginación */}
					{totalProducts > 8 && (
						<div className="mt-12 flex justify-center">
							<Pagination
								totalItems={totalProducts}
								page={page}
								setPage={setPage}
							/>
						</div>
					)}
				</div>
			</div>
		</>
	);
};
