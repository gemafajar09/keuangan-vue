export interface Installment {
    id: number;
    description: string;
    total_amount: number;
    remaining_amount: number;
    monthly_payment: number;
    start_date: string;
    end_date: string;
    status: 'active' | 'completed';
    created_at?: string;
    updated_at?: string;
}
