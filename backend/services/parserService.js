const puppeteer = require('puppeteer');

async function safeParse(url) {
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/109.0.0.0 Safari/537.36'
    );

    await page.setRequestInterception(true);
    page.on('request', req => {
        const blocked = ['image', 'stylesheet', 'font'];
        if (blocked.includes(req.resourceType())) req.abort();
        else req.continue();
    });

    await page.goto(url, { waitUntil: 'networkidle2' });
    const data = await page.evaluate(() => document.body.innerText);
    await browser.close();
    return data;
}

module.exports = { safeParse };