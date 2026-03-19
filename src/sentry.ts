import * as Sentry from "@sentry/node";

export function initSentry(dsn: string) {
    // Tip: Use separate environments (dev/prod) for monitoring
    Sentry.init({
        dsn,
        tracesSampleRate: 1.0,
        environment: process.env.APIFY_IS_AT_HOME ? "production" : "development",
        // Pro Tip: Enable debug for local testing if needed
        debug: !process.env.APIFY_IS_AT_HOME,
    });

    console.log("Sentry monitoring initialized.");
}

// Custom helper to track scraping vs conversion metrics
export function trackMetric(name: string, value: any) {
    Sentry.setContext("scraper_metrics", { [name]: value });
}
