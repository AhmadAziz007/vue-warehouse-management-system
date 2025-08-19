import { Product } from "@/models/product";

export interface DashboardResponse {
    data: {
        products_limit_stock: Product[];
        total_products: number;
        total_stock: number;
    };
    message: string;
}
