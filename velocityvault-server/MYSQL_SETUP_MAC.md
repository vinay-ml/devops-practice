# Local MySQL Setup On macOS

Use these steps to create the local `ecommerce` database and load the 20 supercar records from `database.sql`.

## 1. Install MySQL

Using Homebrew:

```bash
brew install mysql
```

Start MySQL:

```bash
brew services start mysql
```

## 2. Create The App User

Open MySQL as root:

```bash
mysql -u root
```

If MySQL asks for a password or rejects the login, use:

```bash
mysql -u root -p
```

Run these SQL commands:

```sql
CREATE USER IF NOT EXISTS 'admin'@'localhost' IDENTIFIED BY 'admin';
GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 3. Load Product Data

From the `velocityvault-server` folder:

```bash
mysql -u admin -p < database.sql
```

Password:

```bash
admin
```

## 4. Verify The Data

```bash
mysql -u admin -p -e "USE ecommerce; SELECT COUNT(*) AS total_products FROM products;"
```

Expected count:

```text
20
```
