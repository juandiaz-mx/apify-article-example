import { createPlaywrightRouter, Dataset } from "crawlee";
import * as Sentry from "@sentry/node";

export const router = createPlaywrightRouter();

// 1. Initial Listing Handler (JSON-LD Trick)
router.addDefaultHandler(async ({ page, enqueueLinks, log }) => {
    log.info(`Processing listing: ${page.url()}`);

    // Tip: Instead of fragile CSS selectors, extract JSON-LD for structured data
    const jsonLdData = await page.$$eval('script[type="application/ld+json"]', (scripts) => {
        return scripts.map(s => JSON.parse(s.textContent || '{}'));
    });

    log.info(`Extracted ${jsonLdData.length} JSON-LD objects`);

    // In a real scenario, we'd parse this to find URLs of individual leads
    // For this mock, let's enqueue a sample enrichment task
    await enqueueLinks({
        label: 'ENRICH',
        globs: ['**/biz/**', '**/place/**'], // Mock URLs for detail pages
    });
});

// 2. Enrichment Handler (Multi-stage Pipeline)
router.addHandler('ENRICH', async ({ page, request, log }) => {
    const { url } = request;
    log.info(`Enriching data for: ${url}`);

    // Measure enrichment health
    Sentry.captureMessage(`Enrichment started for ${url}`, 'info');

    // Tip: Use a separate browser context or clear cookies/headers 
    // to bypass rate limits when enriching from social/website links.
    const leadData = {
        title: await page.title(),
        url: page.url(),
        scrapedAt: new Date().toISOString(),
    };

    // Save enriched result to public dataset
    await Dataset.pushData(leadData);
    
    // Custom Sentry metric for successful enrichment
    Sentry.setContext("enrichment_stats", { status: "success", lead: leadData.title });
});
