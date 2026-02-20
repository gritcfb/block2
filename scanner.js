const axios = require("axios");

async function scan(url) {
    let errors = 0;
    console.log(`\n🔎 Scanning ${url}...\n`);

    // HTTPS
    if (url.startsWith("http://")) {
        console.log("❌ Site is using HTTP");
        errors++;
    } else {
        console.log("✅ HTTPS detected!");
    }

    // Sensitive paths
    const commonPaths = [
        "/admin",
        "/login",
        "/.env",
        "/config",
        "/backup.sql"
    ];

    for (let path of commonPaths) {
        try {
            const response = await axios.get(url + path);
            if (response.status === 200) {
                console.log(`⚠️  Potentially exposed path found: ${path}`);
                errors++;
            }
        } catch (err) {
            // Do nothing
        }
    }

    // Security headers
    const commonHeaders = [
        "content-security-policy",
        "strict-transport-security",
        "x-frame-options",
        "x-content-type-options",
        "referrer-policy",
        "cross-origin-opener-policy",
    ];

    try {
        const response = await axios.get(url);

        const headers = response.headers;

        console.log(`\n${Object.keys(headers).length} headers found\n`)

        for(let header of commonHeaders) {
            if(!headers[header]) {
                console.log(`⚠️  Missing ${header} header`);
                errors++;
            }
        }

    } catch (err) {
        console.log("Error scanning main page:", err.message);
    }

    console.log("\n✅ Scan complete!");
    console.log(`${errors} potential security risks found\n`);
}

const target = process.argv[2];

if (!target) {
  console.log("Incorrect URL given! Please follow proper format (i.e. https://example.com)");
  process.exit(1);
}

scan(target);