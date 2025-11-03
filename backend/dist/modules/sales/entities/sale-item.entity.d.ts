import { Sale } from './sale.entity';
import { Product } from './product.entity';
export declare class SaleItem {
    id: number;
    saleId: number;
    sale: Sale;
    productId: number;
    product: Product;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    discount: number;
    increase: number;
    observation: string;
    createdAt: Date;
}
