
// Sri Lanka Development Explorer
// Step 4: Interactive historical charts

const API_BASE = "https://api.worldbank.org/v2/country/LKA/indicator/";

// Indicator information
const indicators = {
    "SP.POP.TOTL": {
        name: "Population",
        valueId: "populationValue",
        yearId: "populationYear",
        format: value => Math.round(value).toLocaleString("en-US"),
        chartFormat: value => Math.round(value).toLocaleString("en-US")
    },

    "NY.GDP.PCAP.CD": {
        name: "GDP per capita",
        valueId: "gdpValue",
        yearId: "gdpYear",
        format: value => "$" + value.toLocaleString("en-US", {
            maximumFractionDigits: 0
        }),
        chartFormat: value => "$" + value.toLocaleString("en-US", {
            maximumFractionDigits: 0
        })
    },

    "SP.DYN.LE00.IN": {
        name: "Life expectancy",
        valueId: "lifeValue",
        yearId: "lifeYear",
        format: value => value.toFixed(1) + " years",
        chartFormat: value => value.toFixed(1) + " years"
    },

    "IT.NET.USER.ZS": {
        name: "Internet usage",
        valueId: "internetValue",
        yearId: "internetYear",
        format: value => value.toFixed(1) + "%",
        chartFormat: value => value.toFixed(1) + "%"
    }
};

// Store downloaded data to avoid repeated API requests
const dataCache = {};

let developmentChart = null;

// Fetch data from World Bank
async function fetchIndicator(code, mode = "normal") {

        // Simulate a slow API response
    if (mode === "slow") {
        await new Promise(resolve => setTimeout(resolve, 5000));
    }

    // Simulate an API failure
    if (mode === "error") {
        throw new Error("Simulated World Bank API failure.");
    }

    // Simulate an empty API response
    if (mode === "empty") {
        return [];
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
        controller.abort();
    }, 15000);

    try {
        const url = `${API_BASE}${code}?format=json&per_page=100`;

        const response = await fetch(url, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid API response.");
        }

        if (data[1] === null) {
            return [];
        }

        if (!Array.isArray(data[1])) {
            throw new Error("Invalid observation data.");
        }

        // Sort observations from oldest to newest
        return data[1].sort(
            (a, b) => Number(a.date) - Number(b.date)
        );

    } finally {
        clearTimeout(timeoutId);
    }
}

// Load all indicator data

async function loadAllData(mode = "normal") {

    const statusMessage =
        document.getElementById("statusMessage");

    // Clear old data before loading a new scenario
    Object.keys(dataCache).forEach(code => {
        delete dataCache[code];
    });

    statusMessage.textContent =
        mode === "slow"
            ? "The API is responding slowly. Please wait..."
            : "Loading historical data...";

    const results = await Promise.allSettled(
        Object.keys(indicators).map(async code => {

            const observations =
                await fetchIndicator(code, mode);

            dataCache[code] = observations;
        })
    );

    const successCount = results.filter(
        result => result.status === "fulfilled"
    ).length;

    const failureCount = results.length - successCount;

    if (successCount === 0) {

        statusMessage.textContent =
            "Unable to retrieve data. Please try again later.";

        return false;
    }

    if (mode === "empty") {

        statusMessage.textContent =
            "The request was successful, but no observations were returned.";

    } else if (failureCount > 0) {

        statusMessage.textContent =
            `${successCount} indicators loaded. ${failureCount} could not be loaded.`;

    } else {

        statusMessage.textContent =
            "Historical data loaded successfully.";
    }

    return true;
}

// Display the latest available values in the summary cards
function updateSummaryCards() {

    Object.entries(indicators).forEach(([code, indicator]) => {

        const observations = dataCache[code] || [];

        const validObservations = observations
            .filter(item =>
                item.value !== null &&
                Number.isFinite(Number(item.value))
            )
            .sort((a, b) => Number(b.date) - Number(a.date));

        const valueElement = document.getElementById(indicator.valueId);
        const yearElement = document.getElementById(indicator.yearId);

        if (validObservations.length === 0) {
            valueElement.textContent = "No data";
            yearElement.textContent = "No available observations";
            return;
        }

        const latest = validObservations[0];

        valueElement.textContent =
            indicator.format(Number(latest.value));

        yearElement.textContent =
            `Latest available year: ${latest.date}`;
    });


    // STEP 5: Calculate and display meaningful insights

    function updateInsights() {

        const selectedCode =
            document.getElementById("indicatorSelect").value;

        const startYear =
            Number(document.getElementById("startYear").value);

        const endYear =
            Number(document.getElementById("endYear").value);

        const latestInsight =
            document.getElementById("latestInsight");

        const changeInsight =
            document.getElementById("changeInsight");

        const indicator = indicators[selectedCode];

        const observations = dataCache[selectedCode] || [];

        // Get valid observations within the selected year range
        const validData = observations
            .filter(item => {
                const year = Number(item.date);

                return (
                    item.value !== null &&
                    Number.isFinite(Number(item.value)) &&
                    year >= startYear &&
                    year <= endYear
                );
            })
            .sort((a, b) => Number(a.date) - Number(b.date));

        // Handle unavailable data
        if (validData.length === 0) {

            latestInsight.textContent =
                "No observations are available for the selected period.";

            changeInsight.textContent =
                "There is not enough data to calculate a historical change.";

            return;
        }

        // Find earliest and latest observations
        const earliest = validData[0];
        const latest = validData[validData.length - 1];

        const firstValue = Number(earliest.value);
        const lastValue = Number(latest.value);

        // Display latest observation
        latestInsight.textContent =
            `The latest available observation is ${indicator.format(lastValue)} in ${latest.date}.`;

        // At least two observations are required for comparison
        if (validData.length < 2) {

            changeInsight.textContent =
                "Only one observation is available. More data is needed to calculate a change.";

            return;
        }

        // Calculate absolute change
        const difference = lastValue - firstValue;

        // Calculate percentage change
        let percentageChange = null;

        if (firstValue !== 0) {
            percentageChange = (difference / Math.abs(firstValue)) * 100;
        }

        let direction = "remained unchanged";

        if (difference > 0) {
            direction = "increased";
        } else if (difference < 0) {
            direction = "decreased";
        }

        let message =
            `Between ${earliest.date} and ${latest.date}, ` +
            `${indicator.name.toLowerCase()} ${direction}.`;

        if (difference !== 0) {

            message +=
                ` The absolute change was ${indicator.format(Math.abs(difference))}.`;
        }

        if (percentageChange !== null) {

            message +=
                ` This represents a ${Math.abs(percentageChange).toFixed(2)}% ` +
                `${difference > 0 ? "increase" : difference < 0 ? "decrease" : "change"}.`;

        } else {

            message +=
                " Percentage change cannot be calculated because the initial value is zero.";
        }

        // Important limitation for GDP per capita
        if (selectedCode === "NY.GDP.PCAP.CD") {

            message +=
                " GDP per capita is measured in current US dollars, so this change is not adjusted for inflation or exchange-rate movements.";
        }

        changeInsight.textContent = message;
    }
}

// Display the selected historical chart
function updateChart() {

    const selectedCode =
        document.getElementById("indicatorSelect").value;

    const startYear =
        Number(document.getElementById("startYear").value);

    const endYear =
        Number(document.getElementById("endYear").value);

    const statusMessage =
        document.getElementById("statusMessage");

    const chartTitle =
        document.getElementById("chartTitle");

    const indicator = indicators[selectedCode];

    if (!indicator) {
        statusMessage.textContent = "Please select a valid indicator.";
        return;
    }

    if (startYear > endYear) {
        statusMessage.textContent =
            "Start year cannot be later than end year.";
        return;
    }

    const observations = dataCache[selectedCode] || [];

    // Filter observations by selected years
    const filteredData = observations.filter(item => {
        const year = Number(item.date);
        return year >= startYear && year <= endYear;
    });

    // Keep null observations as gaps in the line chart
    const chartData = filteredData.map(item => ({
        year: item.date,
        value: item.value === null ? null : Number(item.value)
    }));

    const validData = chartData.filter(
        item => item.value !== null &&
                Number.isFinite(item.value)
    );

    chartTitle.textContent =
        `${indicator.name} (${startYear}–${endYear})`;

    if (developmentChart) {
        developmentChart.destroy();
        developmentChart = null;
    }

    if (validData.length === 0) {
        statusMessage.textContent =
            "No observations are available for this indicator in the selected year range.";

        updateInsights();

        return;
    }

    statusMessage.textContent =
        `${validData.length} available observations displayed.`;

    const ctx = document
        .getElementById("developmentChart")
        .getContext("2d");

    developmentChart = new Chart(ctx, {

        type: "line",

        data: {
            labels: chartData.map(item => item.year),

            datasets: [{
                label: indicator.name,

                data: chartData.map(item => item.value),

                borderColor: "#159b91",
                backgroundColor: "rgba(21, 155, 145, 0.12)",

                borderWidth: 3,

                pointRadius: 4,
                pointHoverRadius: 7,

                pointBackgroundColor: "#123b5d",

                fill: true,
                tension: 0.3,

                spanGaps: false
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: "index"
            },

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: context => {
                            const value = context.parsed.y;

                            return value === null
                                ? "No observation"
                                : indicator.chartFormat(value);
                        }
                    }
                }
            },

            scales: {
                x: {
                    title: {
                        display: true,
                        text: "Year"
                    }
                },

                y: {
                    title: {
                        display: true,
                        text: indicator.name
                    },

                    ticks: {
                        callback: value => {
                            if (selectedCode === "NY.GDP.PCAP.CD") {
                                return "$" + Number(value).toLocaleString("en-US");
                            }

                            if (selectedCode === "IT.NET.USER.ZS") {
                                return value + "%";
                            }

                            return Number(value).toLocaleString("en-US");
                        }
                    }
                }
            }
        }
    });

    updateInsights();
}

// Update chart when the user applies filters
function applyFilters() {
    updateChart();
}

// Start the application

// Start the dashboard
async function initializeDashboard() {

    const lastUpdated = document.getElementById("lastUpdated");
    const statusMessage = document.getElementById("statusMessage");

    // Attach event listeners immediately
    document.getElementById("applyFilters")
        .addEventListener("click", updateChart);

    document.getElementById("indicatorSelect")
        .addEventListener("change", updateChart);

    document.getElementById("startYear")
        .addEventListener("change", updateChart);

    document.getElementById("endYear")
        .addEventListener("change", updateChart);

    document.getElementById("runDemo")
        .addEventListener("click", runDemo);    

    // Load API data
    const success = await loadAllData();

    if (!success) {
        lastUpdated.textContent =
            "Data could not be retrieved from the World Bank.";
        return;
    }

    // Display summary cards
    updateSummaryCards();

    // Display chart using current selections
    updateChart();

    lastUpdated.textContent =
        "Source: World Bank Open Data | Historical observations may have missing years.";
}

// Initialize application
document.addEventListener(
    "DOMContentLoaded",
    initializeDashboard
);


// Run the selected testing scenario
async function runDemo() {

    const demoMode =
        document.getElementById("demoMode").value;

    const demoMessage =
        document.getElementById("demoMessage");

    const runButton =
        document.getElementById("runDemo");

    const statusMessage =
        document.getElementById("statusMessage");

    const lastUpdated =
        document.getElementById("lastUpdated");

    // Prevent repeated clicks during testing
    runButton.disabled = true;
    runButton.textContent = "Testing...";

    demoMessage.textContent =
        "Running the selected test scenario...";

    try {

        const success = await loadAllData(demoMode);

        // Refresh cards and chart using the test result
        updateSummaryCards();
        updateChart();

        if (demoMode === "slow") {

            demoMessage.textContent =
                "Slow response test completed. The application displayed a loading message while waiting.";

        } else if (demoMode === "error") {

            statusMessage.textContent =
                "API request failed. Please check your connection or try again later.";

            lastUpdated.textContent =
                "Data is currently unavailable.";

            demoMessage.textContent =
                "Failure test completed. The application displayed an error message instead of crashing.";

        } else if (demoMode === "empty") {

            demoMessage.textContent =
                "Empty response test completed. The application handled the absence of observations.";

        } else if (success) {

            demoMessage.textContent =
                "Normal test completed. Real World Bank data was loaded successfully.";

            lastUpdated.textContent =
                "Source: World Bank Open Data | Historical observations may have missing years.";

        } else {

            demoMessage.textContent =
                "The real API could not be reached. Please try again later.";
        }

    } catch (error) {

        console.error("Testing error:", error);

        statusMessage.textContent =
            "An unexpected error occurred while testing the application.";

        demoMessage.textContent =
            "The test could not be completed. Check the browser Console.";

    } finally {

        runButton.disabled = false;
        runButton.textContent = "Run test";
    }
}


