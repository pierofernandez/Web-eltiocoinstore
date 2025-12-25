import { Database } from '../../supabase/types';
import { JSONContent } from '@tiptap/react';


export interface Color {
	name: string;
	color: string;
	price: number;
}

type VariantRow = Database['public']['Tables']['variants']['Row'];
export interface VariantProduct extends VariantRow { }

type ProductRow = Database['public']['Tables']['products']['Row'];
export interface Product extends ProductRow {
	variants: VariantProduct[];
}

export interface PreparedProducts extends Product {
	price: number;
	colors: {
		name: string;
		color: string;
	}[];
}

export interface ProductInput {
	name: string;
	category: string;
	platform: string;
	slug: string;
	features: string[];
	description: JSONContent;
	images: File[];
	variants: VariantInput[];
}

export interface VariantInput {
	id?: string;
	stock: number;
	price: number;
	color: string;
	colorName: string;
}
