export declare class ProductAnalysisDto {
    startDate: string;
    endDate: string;
    channelIds?: number[];
    categoryIds?: number[];
    dayOfWeek?: number;
    startHour?: number;
    endHour?: number;
    orderBy?: 'quantity' | 'revenue';
    orderDirection?: 'ASC' | 'DESC';
    limit?: number;
}
