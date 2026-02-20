# Deployment Guide: Miele Spine-IoT Client

This document provides detailed instructions for deploying the Miele Spine-IoT Dashboard as a local server in your network.

## Prerequisites

- **Host Machine**: Ubuntu Server (or any Docker-compatible OS) at `192.168.1.252`.
- **Software**: Docker and Docker Compose installed.
- **Miele Account**: A registered Miele Third-Party API account with `Client ID` and `Client Secret`.
- **Node.js**: (Optional) Version 20+ for local development.

## Setup Instructions

### 1. Clone the Repository

Clone the project files to your production server.

### 2. Configure Environment Variables

Create or edit the `.env.local` file in the project root:

```env
# Miele API Credentials
MIELE_CLIENT_ID=your_client_id_here
MIELE_CLIENT_SECRET=your_client_secret_here
MIELE_REDIRECT_URI=http://192.168.1.252:3000/api/auth/callback
MIELE_TOKEN_URL=https://auth.domestic.miele-iot.com/partner/realms/mcs/protocol/openid-connect/token

# Spine-IoT API
SPINE_API_BASE_URL=https://ems.domestic.miele-iot.com/v1

# Application Settings
NEXT_PUBLIC_APP_URL=http://192.168.1.252:3000
```

### 3. Build and Start with Docker Compose

Run the following command in the project root to build the production container and start the service:

```bash
docker compose up -d --build
```

The application will be available at `http://192.168.1.252:3000`.

## Webhook Verification

The Spine-IoT API will send event updates to:
`http://192.168.1.252:3000/api/webhook`

To verify the endpoint manually, you can send a test POST request:

```bash
curl -X POST http://192.168.1.252:3000/api/webhook \
     -H "Content-Type: application/json" \
     -d '[{"change": "createReplace", "device": {"deviceId": "test-device", "deviceType": "Washing Machine"}}]'
```

Check the Docker logs to see the incoming payload:

```bash
docker compose logs -f spine-iot-client
```

## Maintenance

- **Restarting**: `docker compose restart`
- **Updating**: `git pull` followed by `docker compose up -d --build`
- **Logs**: `docker compose logs -f`
