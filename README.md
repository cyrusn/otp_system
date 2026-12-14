# LPSS TOTP Login System

A local admin application for managing users' TOTP authenticator enrollment,
printing QR-code setup instructions, and validating one-time passwords.

## Requirements

- Node.js 20.9 or later
- npm
- OpenSSL (for generating secure local credentials)

## Set up locally

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Generate unique random values for the root password and TOTP master secret:

   ```bash
   openssl rand -hex 32
   ```

   Run the command separately for each value. Put one generated value in
   `ROOT_PASSWORD` and the other in `TOTP_SECRET` in `.env.local`. Set
   `ROOT_USERNAME` to the username you want to use for the administrator.
   Do not commit `.env.local` or share its values.

   `DATABASE_PATH` defaults to `./data/database.sqlite`; the directory and
   database are created automatically on first startup. Existing database
   records are preserved. Leave `BASE_PATH` unset for local development.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) and sign in with the
   `ROOT_USERNAME` and `ROOT_PASSWORD` you configured. The SQLite database and
   required tables are initialized when the Node server starts.

## Local verification API

The public TOTP verification endpoint is:

```text
GET http://localhost:3000/api/validate?u=USERNAME&p=6_DIGIT_CODE
```

Replace `USERNAME` and `6_DIGIT_CODE` with the account name and current
authenticator code. The endpoint returns a JSON response indicating whether
the code is valid.

## Useful commands

```bash
npm run dev    # Start the local development server
npm run lint   # Run ESLint
npm run build  # Build the application
npm start      # Start the production build locally
```
