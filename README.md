# Serverless Ingestion API

A serverless API built using **AWS SAM**, **AWS Lambda**, **API Gateway**, and **DynamoDB**.  
This API ingests and retrieves JSON data via HTTP and stores it in a DynamoDB table.

---

## 🧩 Architecture Overview

### Components
- **API Gateway** – Exposes `/` endpoint for HTTP POST and GET requests  
- **AWS Lambda** – Handles both POST and GET logic in a single function (`src/app.js`)  
- **DynamoDB (ItemsTable)** – Persists ingested JSON items  
- **AWS SAM** – Manages infrastructure, packaging, and deployment

### Data Flow
Client → API Gateway → Lambda → DynamoDB


---

## 🚀 Features

- `POST /` – Ingest JSON data into DynamoDB  
  - Auto-generates a UUID if no `id` is supplied  
  - Supports user-defined IDs for deterministic testing  
- `GET /` – Returns all items in the DynamoDB table  
- `GET /?id=<value>` – Retrieves a single item by its `id`

---

## 🧰 Technologies Used

| Component | Technology |
|------------|-------------|
| Runtime | Node.js 20.x |
| Infrastructure | AWS SAM (Serverless Application Model) |
| Database | AWS DynamoDB |
| API Layer | AWS API Gateway |
| Language | JavaScript (ES Modules) |
| Tools | PowerShell, AWS CLI, SAM CLI |

---

## 🧱 Project Structure

serverless-ingestion-api/
├── src/
│ └── app.js # Lambda handler for POST and GET
├── template.yaml # SAM template defining resources
├── package.json
└── README.md


---

## ⚙️ Deployment Instructions

### Prerequisites
- AWS CLI configured (`aws configure`)
- AWS SAM CLI installed
- An existing S3 bucket for packaging:  
  **tan-sam-bucket-20251106-001**
- Node.js 20+ installed locally

### Build and Deploy

Run the following from your project root:

```bash
sam build
sam deploy --stack-name serverless-ingestion-api \
  --s3-bucket tan-sam-bucket-20251106-001 \
  --capabilities CAPABILITY_IAM \
  --region us-west-1
