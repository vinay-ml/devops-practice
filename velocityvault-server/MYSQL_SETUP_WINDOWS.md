# Local MySQL Setup On Windows

Use these steps to create the local `ecommerce` database and load the 20 supercar records from `database.sql`.

## 1. Install MySQL

Install **MySQL Community Server** from:

```text
https://dev.mysql.com/downloads/mysql/
```

During setup:

- Choose a root password only if the installer requires it.
- Keep MySQL Server running as a Windows service.
- Make sure the MySQL command line tools are available from your terminal.

## 2. Open A Terminal

Use PowerShell or Command Prompt.

Go to the server folder:

```
cd path\to\velocityvault-server
```

Example:

```
cd C:\Users\vinay\Documents\work\myprojects\web\devops\velocityvault-server
```

## 3. Create The App User

Open MySQL as root:

```powershell
mysql -u root
```

If MySQL asks for a password or rejects the login, use:

```powershell
mysql -u root -p
```

Run these SQL commands:

```sql
CREATE USER IF NOT EXISTS 'admin'@'localhost' IDENTIFIED BY 'admin';
GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 4. Load Product Data

From the `velocityvault-server` folder:

```powershell
mysql -u admin -p < database.sql
```

Password:

```
admin
```

## 5. Verify The Data

```powershell
mysql -u admin -p -e "USE ecommerce; SELECT COUNT(*) AS total_products FROM products;"
```

Expected count:

```text
20
```
