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

## Pro Tips for Production-Grade Scraping
- **JSON-LD vs DOM**: Always prioritize `ld+json` scripts. They are usually more complete and significantly more stable than CSS classes.
- **Multi-stage Enrichment**: By enqueuing enrichment as a separate task (with its own label/handler), you can manage concurrency and retries independently of the main crawl.
- **Sentry Integration**: Use breadcrumbs to trace the state of your scraper before an error happens. This is invaluable when debugging proxy-related failures.
- **Proxy Management**: For production, use residential proxies for the enrichment stage, as business websites are often more sensitive than Google Maps.

## Support
This example was created for the Apify Content Writing Program. If you have questions, reach out on the Apify Discord!
