export interface Campaign {
    campaign_id?: number;
    name: string;
    description: string;
    start_date: string;
    end_date: string;
    discount_type: 'percentage' | 'fixed';
    discount_value: number;
    status: 'draft' | 'live' | 'inactive';
    public_url?: string | null;
    qr_code_url?: string | null;
}

export interface CampaignFormData {
    name: string;
    description: string;
    start_date: string;
    end_date: string;
    discount_type: 'percentage' | 'fixed';
    discount_value: number;
    status: 'draft' | 'live' | 'inactive';
}
