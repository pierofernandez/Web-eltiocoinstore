export interface OrderInput {
	address: {
		city: string;
		state: string;
		postalCode?: string;
		country: string;
	};
	cartItems: {
		variantId: string;
		quantity: number;
		price: number;
	}[];
	totalAmount: number;
	paymentScreenshot?: string;
}


export interface OrderItemSingle {
	created_at: string | null;
	id: number;
	status: string;
	total_amount: number;
};

export interface OrderWithCustomer {
	id: number;
	status: string;
	total_amount: number;
	created_at: string | null;
	customers: {
		full_name: string;
		email: string;
	} | null;
}