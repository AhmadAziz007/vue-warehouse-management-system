import { Product } from "@/models/product";

export interface ProductsResponse {
    Code: number;
    Status: string;
    Data: Product[];
    Meta: {
        last_page: number;
        page: number;
        total: number;
    };
}
