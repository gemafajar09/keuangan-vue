export interface TransactionDetailPayload {
    accountId: number;
    debit: number;
    credit: number;
}

export interface TransactionPayload {
    transactionDate: string;
    reference: string;
    description: string;
    details: TransactionDetailPayload[];
}