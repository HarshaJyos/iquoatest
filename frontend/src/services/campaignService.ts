import axios from 'axios';
import { Campaign, CampaignFormData } from '../types/campaign';

// Generate a random API key (in production, this should be managed securely)
export const API_KEY = 'your-secret-api-key'; // must match backend

const api = axios.create({
    baseURL: 'http://localhost:8001',
    headers: {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY
    }
});

export const campaignService = {
    createCampaign: async (campaign: CampaignFormData): Promise<Campaign> => {
        const response = await api.post<Campaign>('/campaigns/', campaign);
        return response.data;
    },

    getCampaigns: async (): Promise<Campaign[]> => {
        const response = await api.get<Campaign[]>('/campaigns/');
        return response.data;
    },

    updateCampaign: async (id: number, campaign: Partial<CampaignFormData>): Promise<Campaign> => {
        const response = await api.put<Campaign>(`/campaigns/${id}`, campaign);
        return response.data;
    },

    deleteCampaign: async (id: number): Promise<void> => {
        await api.delete(`/campaigns/${id}`);
    },

    publishCampaign: async (id: number): Promise<{ message: string; public_url: string; qr_code_url: string }> => {
        const response = await api.post(`/campaigns/${id}/publish`);
        return response.data;
    },

    applyCampaignToProduct: async (sku: string, campaignId: number): Promise<{ message: string }> => {
        const response = await api.post(`/products/${sku}/apply-campaign?campaign_id=${campaignId}`);
        return response.data;
    },

    removeCampaignFromProduct: async (sku: string): Promise<{ message: string }> => {
        const response = await api.delete(`/products/${sku}/remove-campaign`);
        return response.data;
    }
};
