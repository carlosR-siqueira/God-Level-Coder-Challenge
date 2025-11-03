export declare class CreateSaleDto {
    brandId: number;
    subBrandId?: number;
    storeId: number;
    channelId: number;
    customerId?: number;
    saleNumber: string;
    saleDate: Date;
    totalAmount: number;
    discountAmount?: number;
    deliveryFee?: number;
    status: string;
    paymentMethod?: string;
    paymentStatus?: string;
    deliveryTime?: number;
    preparationTime?: number;
}
