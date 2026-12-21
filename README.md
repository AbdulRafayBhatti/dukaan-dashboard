# Dukaan Ledger (CSC 337 Assignment 4)

A small Next.js dashboard for a WhatsApp shop assistant, built for Assignment 4.
It uses made-up demo records held in memory; it is not connected to the assistant's database.

- Branch `before`: deliberately vulnerable. Run locally only. Never deploy it.
- Branch `main`: mitigated version (Next.js 16.5.2).
- `evidence/`: captured output and screenshots. `scripts/`: PowerShell helpers.

## Run locally (PowerShell)
    npm ci
    $env:SESSION_SECRET = "replace-with-32-or-more-random-characters"
    $env:ADMIN_PASSWORD = "choose-a-long-password"
    npm run build; npm start

## Limits
Rate limiting is per server instance. There is one shared account and no server-side session revocation.
