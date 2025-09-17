import React from 'react';
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Grid,
} from '@mui/material';
import { Campaign } from '../types/campaign';
import { Product } from '../types/product';
import { campaignService } from '../services/campaignService';
import { useCampaigns } from '../context/CampaignContext';

interface ProductCardProps {
    product: Product;
    onRefresh: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onRefresh }) => {
    const { campaigns } = useCampaigns();
    const activeCampaigns = campaigns.filter(c => c.status === 'live');

    const handleApplyCampaign = async (campaignId: number) => {
        try {
            await campaignService.applyCampaignToProduct(product.sku, campaignId);
            onRefresh();
        } catch (error) {
            console.error('Failed to apply campaign:', error);
        }
    };

    const handleRemoveCampaign = async () => {
        try {
            await campaignService.removeCampaignFromProduct(product.sku);
            onRefresh();
        } catch (error) {
            console.error('Failed to remove campaign:', error);
        }
    };

    const getDisplayPrice = () => {
        if (product.discounted_price !== null) {
            return (
                <Box>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        style={{ textDecoration: 'line-through' }}
                    >
                        ${product.price.toFixed(2)}
                    </Typography>
                    <Typography variant="h6" color="error">
                        ${product.discounted_price.toFixed(2)}
                    </Typography>
                </Box>
            );
        }
        return (
            <Typography variant="h6">
                ${product.price.toFixed(2)}
            </Typography>
        );
    };

    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardMedia
                component="img"
                height="200"
                image={product.image_url}
                alt={product.product_name}
                sx={{ objectFit: 'contain' }}
            />
            <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h6" component="div">
                    {product.product_name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                    SKU: {product.sku}
                </Typography>
                {getDisplayPrice()}
                
                <Box sx={{ mt: 2 }}>
                    {product.active_campaign ? (
                        <>
                            <Typography variant="body2" color="primary" gutterBottom>
                                Active Campaign: {product.active_campaign.name}
                            </Typography>
                            <Button
                                variant="outlined"
                                color="secondary"
                                onClick={handleRemoveCampaign}
                                size="small"
                            >
                                Remove Campaign
                            </Button>
                        </>
                    ) : (
                        <FormControl fullWidth size="small">
                            <InputLabel>Apply Campaign</InputLabel>
                            <Select
                                value=""
                                onChange={(e) => handleApplyCampaign(Number(e.target.value))}
                                label="Apply Campaign"
                            >
                                {activeCampaigns.map((campaign) => (
                                    <MenuItem key={campaign.campaign_id} value={campaign.campaign_id}>
                                        {campaign.name} ({campaign.discount_type === 'percentage' ? 
                                            `${campaign.discount_value}%` : 
                                            `$${campaign.discount_value} off`})
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
};
