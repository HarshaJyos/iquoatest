# API Documentation

## General Information

### Base URL
```
http://localhost:8001
```

### Authentication
All secured endpoints require an API key to be sent in the header:
```
X-API-Key: your-secret-api-key
```

### Common Response Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden (Invalid API Key)
- 404: Not Found
- 422: Validation Error
- 500: Internal Server Error

## Products API

### 1. List All Products
```
GET /products
```
**Description:** Retrieve a list of all products in the database.

**Authentication:** Not required

**Response:**
```json
[
  {
    "sku": "P001",
    "product_name": "Blue T-shirt",
    "price": 29.99,
    "image_url": "https://picsum.photos/id/1/300/300"
  }
]
```

## Campaigns API

### 1. Create Campaign
```
POST /campaigns/
```
**Description:** Create a new marketing campaign.

**Authentication Required:** Yes

**Headers:**
```
X-API-Key: your-secret-api-key
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Summer Sale",
  "description": "Big summer discounts",
  "start_date": "2025-09-17",
  "end_date": "2025-10-17",
  "discount_type": "percentage",  // "percentage" or "fixed"
  "discount_value": 20.0,
  "status": "draft"  // Optional, defaults to "draft"
}
```

**Response:**
```json
{
  "campaign_id": 1,
  "name": "Summer Sale",
  "description": "Big summer discounts",
  "start_date": "2025-09-17",
  "end_date": "2025-10-17",
  "discount_type": "percentage",
  "discount_value": 20.0,
  "status": "draft",
  "public_url": null,
  "qr_code_url": null
}
```

### 2. List All Campaigns
```
GET /campaigns/
```
**Description:** Retrieve a list of all campaigns.

**Authentication Required:** Yes

**Headers:**
```
X-API-Key: your-secret-api-key
```

**Query Parameters:**
- skip (optional): Number of records to skip (default: 0)
- limit (optional): Maximum number of records to return (default: 10)

**Response:**
```json
[
  {
    "campaign_id": 1,
    "name": "Summer Sale",
    "description": "Big summer discounts",
    "start_date": "2025-09-17",
    "end_date": "2025-10-17",
    "discount_type": "percentage",
    "discount_value": 20.0,
    "status": "draft",
    "public_url": null,
    "qr_code_url": null
  }
]
```

### 3. Get Campaign by ID
```
GET /campaigns/{campaign_id}
```
**Description:** Retrieve details of a specific campaign.

**Authentication Required:** Yes

**Headers:**
```
X-API-Key: your-secret-api-key
```

**Path Parameters:**
- campaign_id: The ID of the campaign to retrieve

**Response:**
```json
{
  "campaign_id": 1,
  "name": "Summer Sale",
  "description": "Big summer discounts",
  "start_date": "2025-09-17",
  "end_date": "2025-10-17",
  "discount_type": "percentage",
  "discount_value": 20.0,
  "status": "draft",
  "public_url": null,
  "qr_code_url": null
}
```

### 4. Update Campaign
```
PUT /campaigns/{campaign_id}
```
**Description:** Update an existing campaign. All fields are optional.

**Authentication Required:** Yes

**Headers:**
```
X-API-Key: your-secret-api-key
Content-Type: application/json
```

**Path Parameters:**
- campaign_id: The ID of the campaign to update

**Request Body:**
```json
{
  "name": "Updated Summer Sale",
  "description": "Updated description",
  "start_date": "2025-09-18",
  "end_date": "2025-10-18",
  "discount_type": "fixed",
  "discount_value": 50.0,
  "status": "draft"
}
```

**Response:**
```json
{
  "campaign_id": 1,
  "name": "Updated Summer Sale",
  "description": "Updated description",
  "start_date": "2025-09-18",
  "end_date": "2025-10-18",
  "discount_type": "fixed",
  "discount_value": 50.0,
  "status": "draft",
  "public_url": null,
  "qr_code_url": null
}
```

### 5. Delete Campaign
```
DELETE /campaigns/{campaign_id}
```
**Description:** Delete a specific campaign.

**Authentication Required:** Yes

**Headers:**
```
X-API-Key: your-secret-api-key
```

**Path Parameters:**
- campaign_id: The ID of the campaign to delete

**Response:**
```json
{
  "message": "Campaign deleted successfully"
}
```

### 6. Publish Campaign
```
POST /campaigns/{campaign_id}/publish
```
**Description:** Publish a campaign, generating a public URL and QR code.

**Authentication Required:** Yes

**Headers:**
```
X-API-Key: your-secret-api-key
```

**Path Parameters:**
- campaign_id: The ID of the campaign to publish

**Response:**
```json
{
  "message": "Campaign published successfully",
  "public_url": "https://example.com/campaigns/1",
  "qr_code_url": "/static/qrcodes/campaign_1.png"
}
```

## Data Models

### Campaign Status Values
- `draft`: Initial state
- `live`: Campaign is published and active
- `inactive`: Campaign has ended or been deactivated

### Discount Types
- `percentage`: Discount is a percentage off (e.g., 20% off)
- `fixed`: Discount is a fixed amount off (e.g., $50 off)

## Frontend Integration Examples

### Example: Create a Campaign (TypeScript/Fetch)
```typescript
const createCampaign = async (campaignData: CampaignCreate) => {
  const response = await fetch('http://localhost:8001/campaigns/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': 'your-secret-api-key'
    },
    body: JSON.stringify(campaignData)
  });
  
  if (!response.ok) {
    throw new Error('Failed to create campaign');
  }
  
  return response.json();
};
```

### Example: List Campaigns (TypeScript/Fetch)
```typescript
const getCampaigns = async () => {
  const response = await fetch('http://localhost:8001/campaigns/', {
    headers: {
      'X-API-Key': 'your-secret-api-key'
    }
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch campaigns');
  }
  
  return response.json();
};
```

### Example: Publish Campaign (TypeScript/Fetch)
```typescript
const publishCampaign = async (campaignId: number) => {
  const response = await fetch(`http://localhost:8001/campaigns/${campaignId}/publish`, {
    method: 'POST',
    headers: {
      'X-API-Key': 'your-secret-api-key'
    }
  });
  
  if (!response.ok) {
    throw new Error('Failed to publish campaign');
  }
  
  return response.json();
};
```

## Notes for Frontend Developers

1. CORS is enabled for all origins in development. In production, specific origins should be configured.

2. All dates should be sent in ISO format (YYYY-MM-DD).

3. The QR code URLs returned by the API are relative paths. Prepend the base URL to access them.

4. Error responses include detailed validation messages when applicable.

5. Pagination is available for the list campaigns endpoint using skip and limit parameters.

6. The API key should be stored securely and not exposed in frontend code in production.
