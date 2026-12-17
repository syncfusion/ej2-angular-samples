export interface SalesOrder {
    OrderID: number;
    CustomerName: string;
    Region: string;
    Category: string;
    OrderDate: Date;
    Quantity: number;
    Amount: number;
    Status: string;
    PaymentMethod: string;
}

export const salesOrderRegions: string[] = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'];
const categories: string[] = ['Electronics', 'Furniture', 'Office Supplies', 'Apparel', 'Groceries'];
const customerNames: string[] = ['Avery Chen', 'Noah Williams', 'Maya Patel', 'Sofia Garcia', 'Liam Johnson'];
const orderStatuses: string[] = ['Delivered', 'Shipped', 'Processing', 'Pending'];
const paymentMethods: string[] = ['Credit Card', 'Wire Transfer', 'PayPal', 'Invoice'];

export const salesOrderData: SalesOrder[] = Array.from({ length: 100 }, (_: unknown, i: number): SalesOrder => ({
    OrderID: 20001 + i,
    CustomerName: customerNames[i % customerNames.length],
    Region: salesOrderRegions[(i * 3 + Math.floor(i / 5)) % salesOrderRegions.length],
    Category: categories[(i * 7 + Math.floor(i / 3)) % categories.length],
    OrderDate: new Date(2026, i % 12, 1 + ((i * 5) % 28)),
    Quantity: 1 + ((i * 7) % 25),
    Amount: Number((120 + ((i * 137) % 4800) + (i % 10) / 10).toFixed(2)),
    Status: orderStatuses[i % orderStatuses.length],
    PaymentMethod: paymentMethods[i % paymentMethods.length]
}));
