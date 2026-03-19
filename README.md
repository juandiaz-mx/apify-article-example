# Working Example: Production-Grade Lead Generation Crawler

This repository is a companion to the article "Building a Production-Ready Lead Generation Engine with Crawlee and Sentry". 

It demonstrates three key professional scraping techniques:
1. **JSON-LD Extraction**: Extracting structured data directly from the page's metadata rather than fragile CSS selectors.
2. **Multi-stage Enrichment**: A pipeline that enqueues specific sub-tasks for data enrichment (e.g., finding social media links or emails).
3. **Observability with Sentry**: Monitoring the "health" of the scraper by tracking enrichment success rates and errors in real-time.

## Features
- **Library**: [Crawlee](https://crawlee.dev/) with Playwright.
- **Monitoring**: [Sentry](https://sentry.io/) for observability.
- **Language**: TypeScript.

## How to Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the crawler:
   ```bash
   npx apify run
   ```

## Production Monitoring
To enable Sentry monitoring, provide your DSN in the actor input:
```json
{
  "sentryDsn": "YOUR_SENTRY_DSN_HERE"
}
```
