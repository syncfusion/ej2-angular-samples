import { IDataSet } from '@syncfusion/ej2-pivotview';

const countries: string[] = ['Canada', 'France', 'Germany', 'United States', 'United Kingdom', 'Australia'];
const categories: { [key: string]: string[] } = {
    Bikes: ['Mountain Bikes', 'Road Bikes', 'Touring Bikes'],
    Accessories: ['Helmets', 'Tires and Tubes', 'Lights'],
    Clothing: ['Jerseys', 'Gloves', 'Shorts']
};
const sources: string[] = ['Online', 'Retail', 'Wholesale'];

/**
 * Generates a deterministic relational dataset (no random values, so renders are repeatable).
 */
export function generateFlatData(count: number = 5000): IDataSet[] {
    const data: IDataSet[] = [];
    const categoryNames: string[] = Object.keys(categories);
    for (let i: number = 0; i < count; i++) {
        const category: string = categoryNames[i % categoryNames.length];
        const products: string[] = categories[category];
        const units: number = (i * 7) % 25 + 1;
        const price: number = ((i * 13) % 90) + 10;
        data.push({
            OrderID: 10000 + i,
            Year: 'FY ' + (2021 + (i % 4)),
            Quarter: 'Q' + ((i % 4) + 1),
            Country: countries[i % countries.length],
            Category: category,
            Product: products[i % products.length],
            Source: sources[i % sources.length],
            Units: units,
            Amount: units * price
        });
    }
    return data;
}
