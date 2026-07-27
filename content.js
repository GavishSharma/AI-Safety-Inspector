// ==========================================
// content.js
// Runs inside the webpage
// ==========================================



// -------------------------------------------------
// Extract the main content from the webpage
// -------------------------------------------------
function extractText() {

    const selectors = [
        "article",
        "main",
        "section",
        "body"
    ];

    for (const selector of selectors) {

        const element = document.querySelector(selector);

        if (element && element.innerText.trim().length > 500) {

            console.log(`Using <${selector}> for extraction`);

            return {
                text: element.innerText,
                source: selector
            };
        }
    }

    // Fallback if nothing useful is found
    return {
        text: "",
        source: "none"
    };
}



// -------------------------------------------------
// Remove unnecessary spaces
// -------------------------------------------------
function cleanText(text) {

    return text
        .replace(/\s+/g, " ")
        .trim();

}



// -------------------------------------------------
// Detect whether this is a legal document
// -------------------------------------------------
function detectLegalPage(text) {

    const lowerText = text.toLowerCase();

    const keywords = [

        "terms of service",

        "terms and conditions",

        "privacy policy",

        "cookie policy",

        "legal"

    ];

    return keywords.some(keyword =>
        lowerText.includes(keyword)
    );

}



// -------------------------------------------------
// Extract page metadata
// -------------------------------------------------
function extractMetadata() {

    return {

        title: document.title,

        url: window.location.href

    };

}



// -------------------------------------------------
// Main function
// This controls the whole workflow
// -------------------------------------------------
function extractPageData() {

    const extracted = extractText();

    const cleanedText = cleanText(extracted.text);

    const metadata = extractMetadata();

    const isLegalPage = detectLegalPage(cleanedText);

    return {

        title: metadata.title,

        url: metadata.url,

        text: cleanedText,

        source: extracted.source,

        isLegalPage: isLegalPage

    };
}



// -------------------------------------------------
// Listen for popup requests
// -------------------------------------------------
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "extractData") {

        console.log("AI Safety Inspector: Extracting page data...");

        const pageData = extractPageData();

        console.log(pageData);

        sendResponse(pageData);

    }

    return false;

});