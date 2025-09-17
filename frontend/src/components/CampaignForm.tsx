import React, { useState } from 'react';
import {
    Box,
    Button,
    Container,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
    Paper,
    Grid,
    SelectChangeEvent,
} from '@mui/material';
import { useCampaigns } from '../context/CampaignContext';
import { CampaignFormData } from '../types/campaign';
import { campaignService } from '../services/campaignService';

const initialFormData: CampaignFormData = {
    name: '',
    description: '',
    start_date: '',
    end_date: '',
    discount_type: 'percentage',
    discount_value: 0,
    status: 'draft'
};

export const CampaignForm: React.FC = () => {
    const [formData, setFormData] = useState<CampaignFormData>(initialFormData);
    const [error, setError] = useState<string>('');
    const [success, setSuccess] = useState<string>('');

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSelectChange = (e: SelectChangeEvent) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const { refreshCampaigns } = useCampaigns();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await campaignService.createCampaign(formData);
            setSuccess('Campaign created successfully!');
            setError('');
            setFormData(initialFormData);
            refreshCampaigns(); // Refresh the campaign list after creating a new campaign
        } catch (err) {
            setError('Failed to create campaign. Please try again.');
            setSuccess('');
        }
    };

    return (
        <Container maxWidth="md">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom>
                    Create New Campaign
                </Typography>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <TextField
                                required
                                fullWidth
                                name="name"
                                label="Name"
                                value={formData.name}
                                onChange={handleInputChange}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={4}
                                name="description"
                                label="Description"
                                value={formData.description}
                                onChange={handleInputChange}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                type="date"
                                name="start_date"
                                label="Start Date"
                                value={formData.start_date}
                                onChange={handleInputChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                type="date"
                                name="end_date"
                                label="End Date"
                                value={formData.end_date}
                                onChange={handleInputChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Discount Type</InputLabel>
                                <Select
                                    name="discount_type"
                                    value={formData.discount_type}
                                    onChange={handleSelectChange}
                                    label="Discount Type"
                                >
                                    <MenuItem value="percentage">Percentage</MenuItem>
                                    <MenuItem value="fixed">Fixed Amount</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                type="number"
                                name="discount_value"
                                label="Discount Value"
                                value={formData.discount_value}
                                onChange={handleInputChange}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel>Status</InputLabel>
                                <Select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleSelectChange}
                                    label="Status"
                                >
                                    <MenuItem value="draft">Draft</MenuItem>
                                    <MenuItem value="live">Live</MenuItem>
                                    <MenuItem value="inactive">Inactive</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        {error && (
                            <Grid item xs={12}>
                                <Typography color="error">{error}</Typography>
                            </Grid>
                        )}

                        {success && (
                            <Grid item xs={12}>
                                <Typography color="success.main">{success}</Typography>
                            </Grid>
                        )}

                        <Grid item xs={12}>
                            <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                fullWidth
                                size="large"
                            >
                                Create Campaign
                            </Button>
                        </Grid>
                    </Grid>
                </Box>
            </Paper>
        </Container>
    );
};
