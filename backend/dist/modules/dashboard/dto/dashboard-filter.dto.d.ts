export declare enum TimeRange {
    TODAY = "today",
    YESTERDAY = "yesterday",
    LAST_7_DAYS = "last7days",
    LAST_30_DAYS = "last30days",
    THIS_MONTH = "thisMonth",
    LAST_MONTH = "lastMonth",
    CUSTOM = "custom"
}
export declare enum GroupBy {
    HOUR = "hour",
    DAY = "day",
    WEEK = "week",
    MONTH = "month"
}
export declare enum OrderStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    PREPARING = "preparing",
    READY = "ready",
    DELIVERED = "delivered",
    CANCELLED = "cancelled",
    REFUNDED = "refunded"
}
export declare enum PaymentMethod {
    CASH = "cash",
    CREDIT_CARD = "credit_card",
    DEBIT_CARD = "debit_card",
    PIX = "pix",
    MEAL_VOUCHER = "meal_voucher",
    BANK_TRANSFER = "bank_transfer",
    OTHER = "other"
}
export declare class DashboardFilterDto {
    timeRange?: TimeRange;
    startDate?: string;
    endDate?: string;
    groupBy?: GroupBy;
    restaurantId?: number;
    categoryId?: number;
    salesChannelId?: number;
    status?: OrderStatus[];
    productId?: number;
    paymentMethod?: PaymentMethod[];
    minAmount?: number;
    maxAmount?: number;
    searchTerm?: string;
    page?: number;
    limit?: number;
}
