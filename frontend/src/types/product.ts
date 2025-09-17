import { Campaign } from './campaign';

export interface Product {
    sku: string;
    product_name: string;
    price: number;
    image_url: string;
    active_campaign_id: number | null;
    discounted_price: number | null;
    active_campaign?: Campaign;
}
