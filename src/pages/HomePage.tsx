import { Cookie } from '../components/home/Cookie';
import { Loader } from '../components/shared/Loader';
import Instagram from '../components/home/Instagram';
import { ProductGrid } from '../components/home/ProductGrid';
import WhatsApp from '../components/home/WhatsApp';
import { prepareProducts } from '../helpers/index';
import { useHomeProducts } from '../hooks';
import Reviews from '../components/home/Reviews';
import { Publicaciones } from '../components/shared/Publicaciones';

export const HomePage = () => {

    const { recentProducts, isLoading } = useHomeProducts();

    if (isLoading) return <Loader />;

    const prepareRecentProducts = prepareProducts(recentProducts);

    return (

        <div >
            <Cookie />
            {/*<FeatureGrid />*/}

            {/* Título para Ofertas Navideñas */}
            <section className="py-8 px-4 sm:px-6 lg:px-8 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-left mb-6">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3 font-orbitron">
                            Ofertas especiales
                        </h2>
                    </div>
                </div>
            </section>

            {/* Productos Recientes */}
            <ProductGrid
                products={prepareRecentProducts}
            />


            {/*<Brands />*/}
            <Reviews />
            <Publicaciones />
            <Instagram />
            <WhatsApp />
        </div>
    );
};

export default HomePage;