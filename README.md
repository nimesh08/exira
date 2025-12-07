# Exira - Sustainable Energy Investment Platform

Exira is a crowdfunding platform connecting retail investors with energy-efficiency projects for Indian MSMEs. It enables users to invest in solar, HVAC, and LED upgrades, earning stable returns while reducing carbon emissions.

## 🚀 Tech Stack

-   **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
-   **Backend**: Next.js API Routes
-   **Database**: PostgreSQL (Neon DB) via Prisma ORM
-   **Authentication**: NextAuth.js (Credentials Provider)
-   **Real-time Updates**: Socket.io (Custom WebSocket Server)
-   **Payments**: Razorpay Integration
-   **Emails**: Nodemailer (SMTP)
-   **Deployment**: AWS EC2, Nginx, PM2, Certbot (SSL)

## 📂 Project Structure

```
exira/
├── prisma/                 # Database schema and migrations
│   └── schema.prisma       # Prisma schema definition
├── src/
│   ├── app/                # Next.js App Router pages and API routes
│   │   ├── (auth)/         # Authentication pages (login, signup)
│   │   ├── api/            # Backend API endpoints
│   │   ├── dashboard/      # User dashboard
│   │   ├── projects/       # Project listing and details
│   │   └── ...
│   ├── components/         # Reusable UI components
│   ├── lib/                # Utilities (DB, Auth, Mail)
│   └── middleware.ts       # Auth protection middleware
├── ws-server.ts            # Custom WebSocket server
├── nginx.conf              # Nginx configuration reference
├── package.json            # Dependencies and scripts
└── README.md               # Project documentation
```

## 🗄️ Database Schema

### User
-   `id`: Unique Identifier
-   `email`: User Email (Unique)
-   `password`: Hashed Password
-   `name`: User Name
-   `role`: USER | ADMIN
-   `investments`: Relation to Investments
-   `transactions`: Relation to Transactions

### Project
-   `id`: Unique Identifier
-   `title`: Project Title
-   `description`: Project Description
-   `targetAmount`: Total Funding Goal
-   `raisedAmount`: Amount Raised So Far
-   `minInvestment`: Minimum Investment Amount
-   `returnRate`: Expected Return Rate (XIRR)
-   `duration`: Investment Duration (Months)
-   `location`: Project Location
-   `risk`: Risk Level (Low, Medium, High)

### Investment
-   `id`: Unique Identifier
-   `amount`: Invested Amount
-   `shares`: Number of Shares
-   `userId`: Investor ID
-   `projectId`: Project ID
-   `razorpayPaymentId`: Razorpay Payment ID
-   `transaction`: Relation to Transaction

### Transaction
-   `id`: Unique Identifier
-   `amount`: Transaction Amount
-   `status`: PENDING | SUCCESS | FAILED
-   `razorpayOrderId`: Razorpay Order ID
-   `razorpayPaymentId`: Razorpay Payment ID
-   `razorpaySignature`: Payment Signature
-   `investmentId`: Linked Investment ID

## 🛠️ Local Development Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/nimesh08/exira.git
    cd exira
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    # Database
    DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"

    # NextAuth
    NEXTAUTH_URL="http://localhost:3000"
    NEXTAUTH_SECRET="your-secret-key"

    # WebSocket
    NEXT_PUBLIC_WS_URL="http://localhost:3001"
    PORT=3001

    # Email (SMTP)
    SMTP_HOST="smtp.provider.com"
    SMTP_PORT=587
    SMTP_USER="your-email"
    SMTP_PASS="your-password"
    SMTP_FROM="noreply@exira.io"

    # Razorpay
    RAZORPAY_KEY_ID="rzp_test_..."
    RAZORPAY_KEY_SECRET="your-secret"
    NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_..."
    ```

4.  **Run Database Migrations**
    ```bash
    npx prisma generate
    npx prisma db push
    ```

5.  **Start Development Server**
    ```bash
    npm run dev
    ```
    -   Web App: `http://localhost:3000`
    -   WebSocket Server: `http://localhost:3001`

## ☁️ EC2 Deployment Guide

1.  **Provision Server**
    -   Launch an Ubuntu EC2 instance.
    -   Allow ports 80 (HTTP), 443 (HTTPS), and 22 (SSH).

2.  **Install Dependencies**
    ```bash
    sudo apt update
    sudo apt install nodejs npm nginx git certbot python3-certbot-nginx
    sudo npm install -g pm2
    ```

3.  **Clone & Build**
    ```bash
    git clone https://github.com/nimesh08/exira.git
    cd exira
    npm install
    npm run build
    ```

4.  **Configure Nginx**
    Edit `/etc/nginx/sites-available/default`:
    ```nginx
    server {
        listen 80;
        server_name exira.io www.exira.io;

        location / {
            proxy_pass http://localhost:3000;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
        }

        location /socket.io/ {
            proxy_pass http://localhost:3001;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
        }
    }
    ```
    Restart Nginx: `sudo systemctl restart nginx`

5.  **Start Application with PM2**
    ```bash
    pm2 start npm --name "exira-web" -- start
    pm2 start dist/ws-server.js --name "exira-ws"
    pm2 save
    ```

6.  **Enable SSL**
    ```bash
    sudo certbot --nginx -d exira.io -d www.exira.io
    ```
