# 🔐 GitHub Secrets Setup Guide

This document explains how to configure the required GitHub repository secrets for the ManusMini CI/CD pipeline.

## 📋 Required Secrets

The following secrets need to be configured in your GitHub repository settings under **Settings > Secrets and variables > Actions**.

### 🚀 Vercel Deployment Secrets

| Secret Name | Description | How to Get |
|-------------|-------------|------------|
| `VERCEL_TOKEN` | Vercel API token for deployment | [Vercel Dashboard](https://vercel.com/account/tokens) → Create Token |
| `VERCEL_ORG_ID` | Your Vercel organization ID | Run `vercel whoami` or check Vercel dashboard |
| `VERCEL_PROJECT_ID` | Your Vercel project ID | Create project on Vercel, find ID in settings |

### 🐳 Docker Hub Secrets

| Secret Name | Description | How to Get |
|-------------|-------------|------------|
| `DOCKER_USERNAME` | Docker Hub username | Your Docker Hub account username |
| `DOCKER_PASSWORD` | Docker Hub access token | [Docker Hub](https://hub.docker.com/settings/security) → New Access Token |

### 📢 Slack Notifications (Optional)

| Secret Name | Description | How to Get |
|-------------|-------------|------------|
| `SLACK_WEBHOOK_URL` | Slack webhook for notifications | Create Slack app → Incoming Webhooks |

### 🔑 API Keys (for application)

| Secret Name | Description | How to Get |
|-------------|-------------|------------|
| `SAMBANOVA_API_KEY` | SambaNova AI API key | [SambaNova Cloud](https://cloud.sambanova.ai) |
| `SERPER_API_KEY` | Serper search API key | [Serper.dev](https://serper.dev) |

## ⚙️ Setup Instructions

### 1. Access Repository Secrets
1. Go to your GitHub repository
2. Click **Settings** tab
3. Navigate to **Secrets and variables** → **Actions**
4. Click **New repository secret**

### 2. Vercel Setup
```bash
# Install Vercel CLI
npm i -g vercel

# Login and get your details
vercel login
vercel whoami

# Link your project (run in frontend directory)
cd frontend
vercel link

# Get project info
vercel project ls
```

### 3. Docker Hub Setup
1. Create account at [hub.docker.com](https://hub.docker.com)
2. Go to **Account Settings** → **Security**
3. Click **New Access Token**
4. Copy the generated token (this is your `DOCKER_PASSWORD`)

### 4. Slack Notifications Setup (Optional)
1. Create a Slack app at [api.slack.com](https://api.slack.com/apps)
2. Enable **Incoming Webhooks**
3. Create webhook for your channel
4. Copy webhook URL

## 🔧 Environment Variables vs Secrets

### GitHub Secrets (Sensitive)
- API keys and tokens
- Database passwords
- Webhook URLs
- Access credentials

### Environment Variables (Non-sensitive)
- Feature flags
- Public API endpoints
- Configuration values
- Build settings

## 📝 Secret Naming Convention

Follow this naming pattern for consistency:
- `SERVICE_TYPE_PURPOSE` (e.g., `VERCEL_API_TOKEN`)
- Use UPPERCASE with underscores
- Be descriptive but concise
- Group related secrets with prefixes

## 🛡️ Security Best Practices

### ✅ Do's
- ✅ Use repository secrets for sensitive data
- ✅ Rotate secrets regularly
- ✅ Use least-privilege access tokens
- ✅ Monitor secret usage in Actions logs
- ✅ Document all required secrets

### ❌ Don'ts
- ❌ Never commit secrets to code
- ❌ Don't use personal access tokens for production
- ❌ Don't share secrets between repositories unnecessarily
- ❌ Don't use overly broad permissions
- ❌ Don't forget to update expired tokens

## 🔍 Troubleshooting

### Common Issues

**"Secret not found" error:**
- Verify secret name matches exactly (case-sensitive)
- Check if secret is set at repository level
- Ensure workflow has access to secrets

**"Invalid token" error:**
- Check if token has expired
- Verify token permissions
- Regenerate token if needed

**Deployment failures:**
- Verify Vercel project is linked correctly
- Check organization and project IDs
- Ensure Vercel token has deployment permissions

### Verification Commands

```bash
# Test Vercel connection
vercel whoami

# Test Docker Hub connection
docker login

# List Vercel projects
vercel project ls
```

## 📋 Secrets Checklist

Before enabling CI/CD, ensure you have configured:

- [ ] `VERCEL_TOKEN` - Vercel deployment token
- [ ] `VERCEL_ORG_ID` - Your Vercel organization ID  
- [ ] `VERCEL_PROJECT_ID` - Your Vercel project ID
- [ ] `DOCKER_USERNAME` - Docker Hub username
- [ ] `DOCKER_PASSWORD` - Docker Hub access token
- [ ] `SLACK_WEBHOOK_URL` - Slack notifications (optional)
- [ ] `SAMBANOVA_API_KEY` - AI service API key
- [ ] `SERPER_API_KEY` - Search API key (optional)

## 🚀 Next Steps

Once all secrets are configured:

1. **Test the pipeline**: Push to `develop` branch to test staging deployment
2. **Monitor logs**: Check GitHub Actions logs for any issues
3. **Verify deployment**: Ensure your app deploys correctly to Vercel
4. **Update documentation**: Keep this guide updated as you add more secrets

---

## 📞 Support

If you encounter issues:
1. Check the [GitHub Actions documentation](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
2. Review Vercel deployment logs
3. Verify all secret values are correct
4. Test individual components before full pipeline

**Remember**: Keep your secrets secure and never share them publicly! 🔒
