## 2024-05-23 - Database Configuration
**Learning:** The project uses `@neondatabase/serverless` which requires `DATABASE_URL` to be a valid PostgreSQL connection string. The `.env.example` may contain a local file path (e.g., `file:./dev.db`) which causes the application to crash on startup.
**Action:** Always ensure `DATABASE_URL` is a valid PostgreSQL URL (or use the built-in fallback by omitting it in dev, though better to be explicit) when running the application.
