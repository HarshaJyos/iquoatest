import React, { useEffect } from 'react';
import {
    Container,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Box,
    CircularProgress,
    Alert,
} from '@mui/material';
import { Delete as DeleteIcon, Publish as PublishIcon, Refresh as RefreshIcon } from '@mui/icons-material';
import { campaignService } from '../services/campaignService';
import { useCampaigns } from '../context/CampaignContext';

export const CampaignList: React.FC = () => {
    const { campaigns, loading, error, refreshCampaigns } = useCampaigns();

    useEffect(() => {
        refreshCampaigns();
        // Set up an interval to refresh the campaigns every 30 seconds
        const interval = setInterval(refreshCampaigns, 30000);
        return () => clearInterval(interval);
    }, [refreshCampaigns]);

    const handleDelete = async (id: number) => {
        try {
            await campaignService.deleteCampaign(id);
            refreshCampaigns();
        } catch (err) {
            console.error('Failed to delete campaign:', err);
        }
    };

    const handlePublish = async (id: number) => {
        try {
            await campaignService.publishCampaign(id);
            refreshCampaigns();
        } catch (err) {
            console.error('Failed to publish campaign:', err);
        }
    };

    return (
        <Container maxWidth="lg">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h5" component="h2">
                        Campaign List
                    </Typography>
                    <IconButton 
                        onClick={() => refreshCampaigns()} 
                        disabled={loading}
                        color="primary"
                        title="Refresh campaigns"
                    >
                        <RefreshIcon />
                    </IconButton>
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Name</TableCell>
                                <TableCell>Start Date</TableCell>
                                <TableCell>End Date</TableCell>
                                <TableCell>Discount</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                                        <CircularProgress />
                                    </TableCell>
                                </TableRow>
                            ) : campaigns.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                                        No campaigns found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                campaigns.map((campaign) => (
                                    <TableRow key={campaign.campaign_id}>
                                        <TableCell>{campaign.name}</TableCell>
                                        <TableCell>{campaign.start_date}</TableCell>
                                        <TableCell>{campaign.end_date}</TableCell>
                                        <TableCell>
                                            {campaign.discount_type === 'percentage'
                                                ? `${campaign.discount_value}%`
                                                : `$${campaign.discount_value}`}
                                        </TableCell>
                                        <TableCell>
                                            <Box
                                                component="span"
                                                sx={{
                                                    px: 2,
                                                    py: 0.5,
                                                    borderRadius: 1,
                                                    backgroundColor: campaign.status === 'live' 
                                                        ? 'success.light'
                                                        : campaign.status === 'draft'
                                                            ? 'warning.light'
                                                            : 'error.light',
                                                    color: 'white'
                                                }}
                                            >
                                                {campaign.status}
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', gap: 1 }}>
                                                {campaign.status === 'draft' && (
                                                    <IconButton
                                                        color="primary"
                                                        onClick={() => campaign.campaign_id && handlePublish(campaign.campaign_id)}
                                                        title="Publish campaign"
                                                    >
                                                        <PublishIcon />
                                                    </IconButton>
                                                )}
                                                <IconButton
                                                    color="error"
                                                    onClick={() => campaign.campaign_id && handleDelete(campaign.campaign_id)}
                                                    title="Delete campaign"
                                                >
                                                    <DeleteIcon />
                                                </IconButton>
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Container>
    );
};
