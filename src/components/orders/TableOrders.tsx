import { useNavigate } from 'react-router-dom';
import { OrderItemSingle } from '../interfaces';
import { formatDateLong, formatPrice, getStatus } from '../../helpers';
import { useCurrencyStore } from '../../store/currency.store';

interface Props {
	orders: OrderItemSingle[];
}

const tableHeaders = ['ID', 'Fecha', 'Estado', 'Total'];

export const TableOrders = ({ orders }: Props) => {
	const navigate = useNavigate();
	const { currency, rates, baseCurrency } = useCurrencyStore();

	return (
		<div className='w-full font-montserrat'>
			<div className='bg-white/[0.02] border border-white/5 rounded-[32px] overflow-hidden backdrop-blur-xl shadow-2xl'>
				{/* Desktop View - Minimalist Table */}
				<div className='hidden md:block overflow-x-auto'>
					<table className='w-full text-left border-collapse'>
						<thead>
							<tr className='border-b border-white/5'>
								{tableHeaders.map((header, index) => (
									<th key={index} className='px-4 sm:px-8 py-6 text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]'>
										{header}
									</th>
								))}
								<th className='px-4 sm:px-8 py-6 text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] text-right'>
									Acción
								</th>
							</tr>
						</thead>

						<tbody className='divide-y divide-white/[0.03]'>
							{orders.map((order) => (
								<tr
									key={order.id}
									className='group cursor-pointer hover:bg-white/[0.02] transition-all duration-300'
									onClick={() => navigate(`/account/pedidos/${order.id}`)}
								>
									<td className='px-4 sm:px-8 py-6'>
										<span className='font-black text-xs sm:text-sm text-gaming-primary tracking-tighter'>
											#{order.id}
										</span>
									</td>
									<td className='px-4 sm:px-8 py-6'>
										<span className='text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-tight'>
											{formatDateLong(order.created_at)}
										</span>
									</td>
									<td className='px-4 sm:px-8 py-6'>
										<span className='inline-flex items-center gap-2 px-2 sm:px-3 py-1 rounded-full bg-gaming-primary/10 border border-gaming-primary/20 text-[8px] sm:text-[9px] font-black text-gaming-primary uppercase tracking-widest'>
											<span className='w-1 h-1 bg-gaming-primary rounded-full animate-pulse' />
											{getStatus(order.status)}
										</span>
									</td>
									<td className='px-4 sm:px-8 py-6'>
										<span className='text-xs sm:text-sm font-black text-white font-orbitron'>
											{formatPrice(order.total_amount, currency, rates, baseCurrency)}
										</span>
									</td>
									<td className='px-4 sm:px-8 py-6 text-right'>
										<button className='text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors flex items-center gap-2 ml-auto'>
											<span className='hidden sm:inline'>Detalles</span>
											<svg className='w-3 h-3 transition-transform group-hover:translate-x-1' viewBox="0 0 20 20" fill="currentColor">
												<path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
											</svg>
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				{/* Mobile View - Floating Cards */}
				<div className='md:hidden p-4 space-y-4'>
					{orders.map((order) => (
						<div
							key={order.id}
							className='bg-white/[0.03] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors active:scale-[0.98]'
							onClick={() => navigate(`/account/pedidos/${order.id}`)}
						>
							<div className='flex justify-between items-start mb-4'>
								<div>
									<span className='block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1'>ID DE PEDIDO</span>
									<span className='text-base font-black text-gaming-primary tracking-tighter'>#{order.id}</span>
								</div>
								<span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gaming-primary/10 border border-gaming-primary/20 text-[8px] font-black text-gaming-primary uppercase tracking-widest'>
									{getStatus(order.status)}
								</span>
							</div>

							<div className='grid grid-cols-2 gap-4 border-t border-white/5 pt-4'>
								<div>
									<span className='block text-[9px] font-black text-gray-600 uppercase tracking-widest mb-1'>FECHA</span>
									<span className='text-[10px] font-bold text-gray-300 uppercase'>{formatDateLong(order.created_at).split('de')[0]}</span>
								</div>
								<div className='text-right'>
									<span className='block text-[9px] font-black text-gray-600 uppercase tracking-widest mb-1'>TOTAL</span>
									<span className='text-sm font-black text-white font-orbitron'>
										{formatPrice(order.total_amount, currency, rates, baseCurrency)}
									</span>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};