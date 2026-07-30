import { splitIntoChunks, countWords } from "./services/textProcessor.js";

document.getElementById("scanBtn").addEventListener("click", scanCurrentPage);

async function scanCurrentPage() {
    const statusElement = document.getElementById("status");

    try {
        // Get the currently active browser tab
        const [activeTab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        // Request data from the content script
        const pageData = await chrome.tabs.sendMessage(
            activeTab.id,
            { action: "extractData" }
        );
        console.log("Received pageData:", pageData);

        // Split page text into chunks
        const chunks = splitIntoChunks(pageData.text, 3000);

        const requestBody = {
            requestId: crypto.randomUUID(),

            document: {
                title: pageData.title,
                url: pageData.url,
                source: pageData.source,
                isLegalPage: pageData.isLegalPage,
                characterCount: pageData.text.length,
                wordCount: countWords(pageData.text)
            },

            chunks: chunks.map((chunk, index) => ({
                chunkId: index + 1,
                text: chunk
            }))
        };

        // Send request to backend
        const response = await fetch("http://localhost:5000/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestBody)
        });

        const result = await response.json();
        console.log(result);

        // Build chunk preview HTML
        const chunkPreview = chunks
            .map((chunk, index) => {
                return `
                    <b>Chunk ${index + 1}</b>
                    Characters: ${chunk.length}<br><br>
                    ${chunk.substring(0, 250)}...
                `;
            })
            .join("<hr>");

        // Display information in the popup
        statusElement.innerHTML = `
            <b>Title:</b><br>${pageData.title}<br><br>

            <b>URL:</b><br>${pageData.url}<br><br>

            <b>Source:</b><br>${pageData.source}<br><br>

            <b>Total Characters:</b><br>${pageData.text.length}<br><br>

            <b>Total Chunks:</b><br>${chunks.length}<br><br>

            <b>Chunk Preview:</b>

            <div style="
                height:300px;
                overflow:auto;
                border:1px solid #ddd;
                padding:10px;
                margin-top:8px;
                background:#141c2e;
                color:#e6edf3;
                border:1px solid #223049;
                text-align:left;
                font-size:12px;
                white-space:pre-wrap;
            ">
                ${chunkPreview}
            </div>
        `;

        // Append backend response for debugging
        statusElement.innerHTML += `
            <hr>
            <h3>Backend Response</h3>
            <pre>${JSON.stringify(result, null, 2)}</pre>
        `;

    } catch (error) {
        console.error("AI Safety Inspector Error:", error);

        statusElement.innerHTML = `
            <span style="color:red;">
                ❌ Failed to scan the current webpage.
                <br><br>
                Please refresh the page and try again.
            </span>
        `;
    }
}
