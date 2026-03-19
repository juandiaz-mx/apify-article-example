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

// 2. Enrichment Handler (Separate Pipeline with Custom Retries)
router.addHandler('ENRICH', async ({ page, request, log, crawler }) => {
    const { url, retryCount = 0 } = request;
    log.info(`Enriching data for: ${url} (Attempt ${retryCount + 1})`);

    // Pro Tip: Log breadcrumbs to Sentry for easier debugging of failed runs
    Sentry.addBreadcrumb({
        category: "scraper",
        message: `Starting enrichment for ${url}`,
        level: "info",
    });

    try {
        // Measure enrichment health
        Sentry.captureMessage(`Enrichment started for ${url}`, 'info');

        // Isolation: Use a clean context for enrichment to avoid side effects
        const leadData = {
            title: await page.title(),
            url: page.url(),
            scrapedAt: new Date().toISOString(),
        };

        // Save enriched result to public dataset
        await Dataset.pushData(leadData);
        
        // Custom Sentry metric for successful enrichment
        Sentry.setContext("enrichment_stats", { status: "success", lead: leadData.title });
        log.info(`Successfully enriched: ${leadData.title}`);

    } catch (error: any) {
        log.error(`Enrichment failed for ${url}: ${error.message}`);
        
        // Pro Tip: Custom retry logic for high-value enrichment tasks
        if (retryCount < 2) {
            log.warning(`Re-enqueuing ${url} for retry...`);
            await crawler.addRequests([{
                url,
                label: 'ENRICH',
                userData: { retryCount: retryCount + 1 },
                uniqueKey: `${url}_retry_${retryCount + 1}`, // Ensure it doesn't get deduped
            }]);
        } else {
            Sentry.captureException(error, {
                tags: { stage: "enrichment", url },
            });
        }
    }
});
