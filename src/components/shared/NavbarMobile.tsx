import { IoMdClose } from 'react-icons/io';
import { useGlobalStore } from '../../store/global.store';
import { Link, NavLink } from 'react-router-dom';
import { navbarLinks } from '../../constants/links';

export const NavbarMobile = () => {
  const setActiveNavMobile = useGlobalStore(state => state.setActiveNavMobile);

  return (
    <>
      <div
        className='fixed inset-0 bg-black/50 z-40 backdrop-blur-sm'
        onClick={() => setActiveNavMobile(false)}
      />

      <div className='bg-gaming-dark border-r border-white/10 h-screen w-[280px] shadow-2xl animate-slide-in-left fixed z-50 top-0 left-0 py-8 px-6 font-orbitron flex flex-col overflow-y-auto'>
        {/* Cabecera con logo y cierre */}
        <div className='flex items-center justify-between mb-10'>
          <Link
            to='/'
            className='transition-all'
            onClick={() => setActiveNavMobile(false)}
          >
            <img
              src='/img/logotiocoins.webp'
              alt='logotiocoins'
              className='max-w-[120px]'
            />
          </Link>

          <button
            onClick={() => setActiveNavMobile(false)}
            className='p-1 hover:text-gaming-primary transition-colors'
          >
            <IoMdClose size={24} className='text-white' />
          </button>
        </div>

        {/* Navegación */}
        <nav className='flex flex-col gap-4'>
          {navbarLinks.map(item => (
            <NavLink
              to={item.href}
              key={item.id}
              className={({ isActive }) => `
                ${isActive
                  ? 'text-gaming-primary bg-gaming-primary/10 border-l-4 border-gaming-primary'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
                }
                transition-all duration-300 font-medium py-3 px-4 text-base tracking-wide rounded-r-md
              `}
              onClick={() => setActiveNavMobile(false)}
            >
              {item.title}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
};
