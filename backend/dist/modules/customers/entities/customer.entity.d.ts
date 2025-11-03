import { Sale } from '../../sales/entities/sale.entity';
export declare class Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    isActive: boolean;
    sales: Sale[];
    createdAt: Date;
    updatedAt: Date;
}
