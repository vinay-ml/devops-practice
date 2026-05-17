# Velocity Vault Ecommerce Microservices

This codebase runs on both macOS and Windows.

## Requirements

- Node.js 18 or later
- npm
- MySQL 8 or later

## Projects

- `velocityvault-client`: React frontend
- `velocityvault-api-gateway`: Node.js API gateway
- `velocityvault-server`: Express product service with MySQL

## Local Environment Files

Each project has an `.env.example` template. Create local `.env` files from those examples.

Current local defaults:

- Client: `http://localhost:3000`
- API gateway: `http://localhost:4000`
- Product service: `http://localhost:5001`
- MySQL database: `ecommerce`
- MySQL user/password: `admin` / `admin`

## Install Dependencies

macOS or Windows:

```bash
cd velocityvault-server
npm install

cd ../velocityvault-api-gateway
npm install

cd ../velocityvault-client
npm install
```

## Setup Local MySQL

Use the OS-specific guide:

- macOS: `velocityvault-server/MYSQL_SETUP_MAC.md`
- Windows: `velocityvault-server/MYSQL_SETUP_WINDOWS.md`

Verify the database has 20 products:

```bash
cd velocityvault-server
mysql -u admin -p -e "USE ecommerce; SELECT COUNT(*) AS total_products FROM products;"
```

## Run On macOS

Open three terminals.

Terminal 1:

```bash
cd velocityvault-server
npm run dev
```

Terminal 2:

```bash
cd velocityvault-api-gateway
npm run dev
```

Terminal 3:

```bash
cd velocityvault-client
npm run dev
```

## Run On Windows

Open three PowerShell windows.

PowerShell 1:

```powershell
cd .\velocityvault-server
npm run dev
```

PowerShell 2:

```powershell
cd .\velocityvault-api-gateway
npm run dev
```

PowerShell 3:

```powershell
cd .\velocityvault-client
npm run dev
```

## API Flow

```text
React client -> API gateway -> Product service -> MySQL
```

Main endpoints:

- Product service: `GET http://localhost:5001/products`
- API gateway: `GET http://localhost:4000/api/products`

## AWS Notes

Do not commit real `.env` files. For AWS deployment, configure environment variables in the target service:

- `velocityvault-server`: DB host, DB user, DB password, DB name, allowed origins
- `velocityvault-api-gateway`: product service URL, client origins
- `velocityvault-client`: API gateway URL
