# Sensitive Files Reference (Security Best Practices)

To keep your project secure, never upload files containing credentials, personal information, or private keys to public repositories like GitHub. 

The following is a list of common sensitive files and folders that **should never be made public**.

---

## 1. Secrets & Credentials (NEVER UPLOAD)

| File Name / Pattern | Description | Why it must be private |
| :--- | :--- | :--- |
| `.env` | Environment Variables file | Contains private API keys, database URLs, and environment configuration. |
| `.env.local`<br>`.env.development.local`<br>`.env.production.local` | Local Environment overrides | Contains local development secrets. |
| `*.pem`<br>`*.key`<br>`*.pfx` | SSL & SSH Private Keys | Grants server-level access or decryption privileges to anyone who possesses it. |
| `credentials.json`<br>`service-account.json`<br>`client_secret.json` | Google Cloud / AWS Credentials | Grants direct API or resource access to your cloud architecture. |
| `id_rsa`<br>`id_ed25519` | SSH Private Keys | Gives root or user access to remote servers. |

---

## 2. Local Database & Configuration Files

| File Name / Pattern | Description | Why it must be private |
| :--- | :--- | :--- |
| `*.db`<br>`*.sqlite`<br>`*.sql` | Local Databases / SQL dumps | May contain private user records, database structures, or testing data. |
| `config/local.json`<br>`config/secrets.json` | Custom application configuration | Often stores system credentials. |

---

## 3. Recommended `.gitignore` Rules for Secrets

Add the following rules to your [.gitignore](file:///D:/Projects/summer26/GeoGame/.gitignore) file to automatically prevent these files from being tracked by Git:

```text
# Secrets and Credentials
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
*.pem
*.key
*.pfx
credentials.json
service-account.json
client_secret.json
id_rsa
id_ed25519

# Databases and Dumps
*.db
*.sqlite
*.sql
```
