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

        // Display information in the popup
        statusElement.innerHTML = `
    <b>Title:</b><br>${pageData.title}<br><br>

    <b>URL:</b><br>${pageData.url}<br><br>

    <b>Source:</b><br>${pageData.source}<br><br>

    <b>Total Characters:</b><br>${pageData.text.length}<br><br>

    <b>Preview:</b>

    <div style="
        height:180px;
        overflow:auto;
        border:1px solid #ddd;
        padding:10px;
        margin-top:8px;
        background:#fff;
        text-align:left;
        font-size:12px;
        white-space:pre-wrap;
    ">
        ${pageData.text.substring(0, 1000)}
    </div>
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