import { Actor } from "apify";
import { PlaywrightCrawler } from "crawlee";
import { router } from "./routes.js";
import { initSentry } from "./sentry.js";

await Actor.init();

const { 
    startUrls = ["https://www.google.com/maps/search/restaurants+in+new+york"], 
    maxRequestsPerCrawl = 20,
    sentryDsn 
} = await Actor.getInput() as any;

// 1. Initialize Sentry for production monitoring
if (sentryDsn) {
    initSentry(sentryDsn);
}

// 2. Setup the crawler with Playwright
const crawler = new PlaywrightCrawler({
    requestHandler: router,
    maxRequestsPerCrawl,
});

// 3. Run the crawl
await crawler.run(startUrls);

await Actor.exit();
