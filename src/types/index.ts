export interface User {
    id: number;
    name: string;
    email: string;
    password:string;
    created_at:Date;
}

export interface Plan {
    id:number;
    name:string;
    monthly_quota: number;
    price: number;
    overage_price_per_unit: number;
    created_at: Date;
}

export interface Subscription {
    id:number;
    user_id: number;
    plan_id: number;
    start_date: Date;
    end_date:Date;
    is_active:boolean;
    created_at:Date;
}

export interface UsageRecord {
    id:number;
    user_id: number;
    action:string;
    units_consumed:number; 
    created_at:Date;
}
export interface BillingSummary {
    userId: number;
    planeName: string;
    monthlyQuota:number;
    currentUsage:number;
    remainingQuota:number;
    overageUnits:number;
    basePrice:number;
    overageCost:number;
    totalcost:number;
}