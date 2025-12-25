import { useQuery } from "@tanstack/react-query";
import { getFilteredProducts } from "../../actions";

export const useFilteredProducts = ({
	page, platforms, category, limit = 8
}: {
	page: number;
	platforms: string[];
	category?: string;
	limit?: number;
}) => {
	const { data, isLoading } = useQuery({
		queryKey: ['filteredProducts', page, platforms, category, limit],
		queryFn: () => getFilteredProducts({ page, platforms, category, limit }),
		retry: false,

	});

	return {
		data: data?.data,
		isLoading,
		totalProducts: data?.count ?? 0,
	}

}