# SaferAI Governance Portal - AWS Deployment Guide

## Overview

This is a pure React app built with Vite, designed to be deployed on AWS S3 + CloudFront with a Lambda backend.

## Architecture

```
┌─────────────────┐
│   CloudFront    │ (CDN)
│   (Cache)       │
└────────┬────────┘
         │
    ┌────▼────┐
    │   S3    │ (Static files)
    │ Bucket  │
    └─────────┘

┌──────────────────┐
│  API Gateway     │ (REST API)
└────────┬─────────┘
         │
    ┌────▼────┐
    │ Lambda   │ (Backend)
    │ Functions│
    └────┬─────┘
         │
    ┌────▼────────┐
    │ DynamoDB    │ (Database)
    │ Tables      │
    └─────────────┘
```

## Prerequisites

- AWS Account with appropriate permissions
- AWS CLI configured (`aws configure`)
- Node.js 18+ installed
- Git installed

## Step 1: Build the React App

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Output will be in ./dist directory
```

## Step 2: Create S3 Bucket

```bash
# Create S3 bucket (replace with your bucket name)
aws s3 mb s3://saferai-governance-portal --region us-east-1

# Enable static website hosting
aws s3 website s3://saferai-governance-portal \
  --index-document index.html \
  --error-document index.html

# Block public access (we'll use CloudFront)
aws s3api put-bucket-public-access-block \
  --bucket saferai-governance-portal \
  --public-access-block-configuration \
  "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"
```

## Step 3: Upload Files to S3

```bash
# Upload all files from dist directory
aws s3 sync ./dist s3://saferai-governance-portal \
  --delete \
  --cache-control "max-age=3600" \
  --exclude "index.html"

# Upload index.html with no-cache
aws s3 cp ./dist/index.html s3://saferai-governance-portal/index.html \
  --cache-control "no-cache, no-store, must-revalidate"
```

## Step 4: Create CloudFront Distribution

```bash
# Create distribution (save the distribution ID)
aws cloudfront create-distribution \
  --origin-domain-name saferai-governance-portal.s3.us-east-1.amazonaws.com \
  --default-root-object index.html \
  --enabled \
  --default-cache-behavior \
  ViewerProtocolPolicy=redirect-to-https,\
  AllowedMethods=GET,HEAD,OPTIONS,\
  CachePolicyId=658327ea-f89d-4fab-a63d-7e88639e58f6 \
  --comment "SaferAI Governance Portal"
```

Or use the AWS Console for more control:
1. Go to CloudFront console
2. Create distribution
3. Set S3 bucket as origin
4. Configure cache behaviors
5. Set index.html as default root object
6. Enable compression
7. Create distribution

## Step 5: Configure API Gateway

The React app expects an API at `/api/*` endpoints. Configure your Lambda backend:

1. Create API Gateway
2. Add Lambda integration for `/api/*`
3. Enable CORS
4. Deploy to a stage

## Step 6: Set Environment Variables

Create `.env.production` file:

```bash
VITE_API_BASE_URL=https://your-api-gateway-url.com
```

Rebuild if needed:

```bash
npm run build
```

## Step 7: Update CloudFront Distribution

After rebuilding, invalidate the cache:

```bash
# Get your distribution ID
DISTRIBUTION_ID="your-distribution-id"

# Invalidate all files
aws cloudfront create-invalidation \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/*"

# Or invalidate specific files
aws cloudfront create-invalidation \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/index.html" "/assets/*"
```

## Continuous Deployment Script

Create `deploy.sh`:

```bash
#!/bin/bash

# Build
npm run build

# Upload to S3
aws s3 sync ./dist s3://saferai-governance-portal \
  --delete \
  --cache-control "max-age=3600" \
  --exclude "index.html"

aws s3 cp ./dist/index.html s3://saferai-governance-portal/index.html \
  --cache-control "no-cache, no-store, must-revalidate"

# Invalidate CloudFront
DISTRIBUTION_ID="your-distribution-id"
aws cloudfront create-invalidation \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/*"

echo "Deployment complete!"
```

Run with:

```bash
chmod +x deploy.sh
./deploy.sh
```

## Monitoring & Logging

### CloudFront Logs
```bash
# Enable logging in CloudFront console
# Logs go to S3 bucket
```

### Lambda Logs
```bash
# View Lambda logs
aws logs tail /aws/lambda/your-function-name --follow
```

### S3 Access Logs
```bash
# Enable access logging in S3 console
```

## Troubleshooting

### 404 Errors on Refresh
- Ensure CloudFront error responses redirect to index.html
- Configure custom error responses in CloudFront

### CORS Issues
- Enable CORS in API Gateway
- Check Lambda response headers

### Slow Performance
- Check CloudFront cache settings
- Enable gzip compression
- Use CloudFront invalidation wisely (costs money)

### API Calls Failing
- Verify API Gateway URL in `.env.production`
- Check Lambda function logs
- Verify CORS headers

## Cost Optimization

1. **CloudFront**
   - Use appropriate cache TTL
   - Compress content
   - Use regional edge caches

2. **S3**
   - Use S3 Standard storage
   - Enable versioning for rollbacks
   - Use lifecycle policies for old versions

3. **Lambda**
   - Optimize function size
   - Use appropriate memory allocation
   - Monitor execution time

4. **API Gateway**
   - Use caching where possible
   - Monitor API calls

## Security Best Practices

1. **S3**
   - Block all public access
   - Use CloudFront for distribution
   - Enable versioning
   - Enable MFA delete

2. **CloudFront**
   - Use HTTPS only
   - Set security headers
   - Enable WAF if needed

3. **API Gateway**
   - Use API keys for rate limiting
   - Enable logging
   - Use VPC endpoints if needed

4. **Lambda**
   - Use IAM roles with least privilege
   - Enable logging
   - Set timeout appropriately

## Rollback

To rollback to a previous version:

```bash
# List S3 versions
aws s3api list-object-versions --bucket saferai-governance-portal

# Restore previous version
aws s3api copy-object \
  --bucket saferai-governance-portal \
  --copy-source saferai-governance-portal/index.html?versionId=PREVIOUS_VERSION_ID \
  --key index.html

# Invalidate CloudFront
aws cloudfront create-invalidation \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/*"
```

## Additional Resources

- [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)
- [AWS CloudFront Documentation](https://docs.aws.amazon.com/cloudfront/)
- [AWS Lambda Documentation](https://docs.aws.amazon.com/lambda/)
- [AWS API Gateway Documentation](https://docs.aws.amazon.com/apigateway/)
- [Vite Documentation](https://vitejs.dev/)

## Support

For issues or questions:
1. Check CloudFront logs
2. Check Lambda logs
3. Check browser console
4. Review AWS documentation
