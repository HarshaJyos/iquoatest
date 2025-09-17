import React, { createContext, useContext, useState, useCallback } from 'react';
import { Campaign } from '../types/campaign';
import { campaignService } from '../services/campaignService';

interface CampaignContextType {
    campaigns: Campaign[];
    loading: boolean;
    error: string | null;
    refreshCampaigns: () => Promise<void>;
}

const CampaignContext = createContext<CampaignContextType | undefined>(undefined);

export const CampaignProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const refreshCampaigns = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await campaignService.getCampaigns();
            setCampaigns(data);
        } catch (err) {
            setError('Failed to fetch campaigns');
            console.error('Error fetching campaigns:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    return (
        <CampaignContext.Provider value={{ campaigns, loading, error, refreshCampaigns }}>
            {children}
        </CampaignContext.Provider>
    );
};

export const useCampaigns = () => {
    const context = useContext(CampaignContext);
    if (context === undefined) {
        throw new Error('useCampaigns must be used within a CampaignProvider');
    }
    return context;
};
