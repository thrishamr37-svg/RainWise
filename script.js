let chart;
let latestReport = null;

function calculateWater() {

    let language = document.getElementById("voiceLanguage").value === "kn-IN" ? "kn" : "en";
    let kn = language === "kn";

    let location = document.getElementById("location").value.trim();
    let area = parseFloat(document.getElementById("area").value);
    let rainfall = parseFloat(document.getElementById("rainfall").value);
    let roof = parseFloat(document.getElementById("roof").value);
    let roofType = document.getElementById("roof").selectedOptions[0].text;
    let members = parseInt(document.getElementById("members").value);
    let dailyUse = parseFloat(document.getElementById("dailyUse").value);
    let storage = parseFloat(document.getElementById("storage").value);

    let result = document.getElementById("result");

    if (location === "" || isNaN(area) || isNaN(rainfall) ||
        isNaN(members) || isNaN(dailyUse) || isNaN(storage) ||
        area <= 0 || rainfall <= 0 || members <= 0 ||
        dailyUse <= 0 || storage <= 0) {

        result.innerHTML = kn
            ? "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಸರಿಯಾಗಿ ನಮೂದಿಸಿ."
            : "Please enter valid details in all fields.";
        return;
    }

    let water = area * rainfall * roof;
    let dailyDemand = members * dailyUse;
    let annualDemand = dailyDemand * 365;
    let tankDays = storage / dailyDemand;
    let waterCoverage = (water / annualDemand) * 100;

    let feasibility;
    let recommendation;

    if (water >= 50000) {
        feasibility = kn ? "ಹೆಚ್ಚಿನ ಸಾಧ್ಯತೆ" : "High Potential";

        recommendation = kn
            ? "ನಿಮ್ಮ ಕಟ್ಟಡದಲ್ಲಿ ಮಳೆನೀರು ಕೊಯ್ಲಿಗೆ ಉತ್ತಮ ಸಾಧ್ಯತೆಯಿದೆ. ಸೂಕ್ತ ಸಂಗ್ರಹಣಾ ಟ್ಯಾಂಕ್‌ನೊಂದಿಗೆ ಮೇಲ್ಛಾವಣಿ ನೀರು ಸಂಗ್ರಹಣಾ ವ್ಯವಸ್ಥೆಯನ್ನು ಸ್ಥಾಪಿಸುವುದನ್ನು ಪರಿಗಣಿಸಿ."
            : "Your building has good rainwater harvesting potential. Consider installing a rooftop collection system with a suitable storage tank.";
    }
    else if (water >= 20000) {
        feasibility = kn ? "ಮಧ್ಯಮ ಸಾಧ್ಯತೆ" : "Moderate Potential";

        recommendation = kn
            ? "ನಿಮ್ಮ ಕಟ್ಟಡದಲ್ಲಿ ಮಳೆನೀರು ಕೊಯ್ಲಿಗೆ ಮಧ್ಯಮ ಸಾಧ್ಯತೆಯಿದೆ. ಸಣ್ಣ ಸಂಗ್ರಹಣಾ ಟ್ಯಾಂಕ್ ಸ್ಥಾಪಿಸಿ, ಛಾವಣಿಯ ನೀರು ಹರಿಯುವ ವ್ಯವಸ್ಥೆಯನ್ನು ಸುಧಾರಿಸಿ."
            : "Your building has moderate rainwater harvesting potential. Consider installing a small storage tank and improving roof drainage.";
    }
    else {
        feasibility = kn ? "ಕಡಿಮೆ ಸಾಧ್ಯತೆ" : "Low Potential";

        recommendation = kn
            ? "ನಿಮ್ಮ ಕಟ್ಟಡದಲ್ಲಿ ಮಳೆನೀರು ಕೊಯ್ಲಿನ ಸಾಧ್ಯತೆ ಸೀಮಿತವಾಗಿದೆ. ಮಳೆನೀರು ಸಂಗ್ರಹಿಸುವ ಬ್ಯಾರೆಲ್‌ಗಳು, ನೀರು ಉಳಿಸುವ ಕ್ರಮಗಳು ಮತ್ತು ಅಂತರ್ಜಲ ಮರುಪೂರಣವನ್ನು ಪರಿಗಣಿಸಿ."
            : "Your building has limited rainwater harvesting potential. Consider rain barrels, water-saving practices and groundwater recharge.";
    }

    result.innerHTML =
        "<h3>" + (kn ? "ಲೆಕ್ಕಾಚಾರದ ಫಲಿತಾಂಶಗಳು" : "Calculation Results") + "</h3>" +
        "<p>" + (kn ? "ಸ್ಥಳ: " : "Location: ") + location + "</p>" +
        "<p>" + (kn ? "ಛಾವಣಿಯ ವಿಸ್ತೀರ್ಣ: " : "Roof Area: ") + area + " m²</p>" +
        "<p>" + (kn ? "ವಾರ್ಷಿಕ ಮಳೆ: " : "Annual Rainfall: ") + rainfall + " mm</p>" +
        "<p>" + (kn ? "ಅಂದಾಜು ನೀರಿನ ಸಂಗ್ರಹಣೆ: " : "Estimated Water Collection: ") + water.toFixed(2) + " " + (kn ? "ಲೀಟರ್/ವರ್ಷ" : "litres/year") + "</p>" +
        "<p>" + (kn ? "ಸಾಧ್ಯತೆ: " : "Feasibility: ") + feasibility + "</p>" +

        "<h3>" + (kn ? "ಕುಟುಂಬದ ನೀರಿನ ಬಳಕೆಯ ವಿಶ್ಲೇಷಣೆ" : "Household Water Analysis") + "</h3>" +
        "<p>" + (kn ? "ದೈನಂದಿನ ಕುಟುಂಬದ ನೀರಿನ ಬೇಡಿಕೆ: " : "Daily Household Demand: ") + dailyDemand.toFixed(2) + " " + (kn ? "ಲೀಟರ್" : "litres") + "</p>" +
        "<p>" + (kn ? "ವಾರ್ಷಿಕ ಕುಟುಂಬದ ನೀರಿನ ಬೇಡಿಕೆ: " : "Annual Household Demand: ") + annualDemand.toFixed(2) + " " + (kn ? "ಲೀಟರ್" : "litres") + "</p>" +
        "<p>" + (kn ? "ನೀರಿನ ಬೇಡಿಕೆಯ ಪೂರೈಕೆ ಪ್ರಮಾಣ: " : "Water Demand Coverage: ") + waterCoverage.toFixed(2) + "%</p>" +
        "<p>" + (kn ? "ನೀರಿನ ಟ್ಯಾಂಕ್ ಸಾಮರ್ಥ್ಯ: " : "Storage Tank Capacity: ") + storage + " " + (kn ? "ಲೀಟರ್" : "litres") + "</p>" +
        "<p>" + (kn ? "ಪೂರ್ಣ ಟ್ಯಾಂಕ್‌ನ ನೀರು ಸಾಕಾಗುವ ಅವಧಿ: " : "Full Tank Supply Duration: ") + tankDays.toFixed(1) + " " + (kn ? "ದಿನಗಳು" : "days") + "</p>" +

        "<h3>" + (kn ? "ಶಿಫಾರಸುಗಳು" : "Recommendations") + "</h3>" +
        "<p>" + recommendation + "</p>";

    latestReport = {
        location: location,
        area: area,
        rainfall: rainfall,
        roofType: roofType,
        water: water,
        feasibility: feasibility,
        recommendation: recommendation,
        members: members,
        dailyUse: dailyUse,
        annualDemand: annualDemand,
        waterCoverage: waterCoverage,
        storage: storage,
        tankDays: tankDays
    };

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(document.getElementById("waterChart"), {
    type: "bar",

    data: {
        labels: [
            kn ? "ವಾರ್ಷಿಕ ನೀರಿನ ಸಂಗ್ರಹಣೆ" : "Annual Water Collection",
            kn ? "ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಬೇಡಿಕೆ" : "Annual Household Demand"
        ],

        datasets: [{
            label: kn ? "ಲೀಟರ್‌ಗಳಲ್ಲಿ" : "Litres per Year",
            data: [water, annualDemand],
            backgroundColor: ["#087f70", "#e6a23c"],
            borderRadius: 8
        }]
    },

    options: {
        responsive: true,

        plugins: {
            title: {
                display: true,
                text: kn
                    ? "ನೀರಿನ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಬೇಡಿಕೆಯ ಹೋಲಿಕೆ"
                    : "Rainwater Collection vs Household Demand"
            },
            legend: {
                display: true
            }
        },

        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: kn ? "ನೀರಿನ ಪ್ರಮಾಣ (ಲೀಟರ್)" : "Water Quantity (Litres)"
                }
            }
        }
    }
});
}
        
function downloadReport() {

    if (latestReport === null) {
        alert("Please calculate first!");
        return;
    }

    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    let language = document.getElementById("language").value;
    let kn = language === "kn";

    doc.setFont("NotoSansKannada_Condensed-Regular", "normal");

    doc.setFontSize(18);
    doc.text(
        kn ? "RainWise - ಮಳೆನೀರು ಕೊಯ್ಲಿನ ವರದಿ" : "RainWise - Feasibility Report",
        20, 20
    );

    doc.setFontSize(11);

    const lines = kn ? [
        "ಸ್ಥಳ: " + latestReport.location,
        "ಛಾವಣಿಯ ವಿಸ್ತೀರ್ಣ: " + latestReport.area + " m2",
        "ವಾರ್ಷಿಕ ಮಳೆ: " + latestReport.rainfall + " mm",
        "ಛಾವಣಿಯ ವಿಧ: " + latestReport.roofType,
        "ಅಂದಾಜು ನೀರಿನ ಸಂಗ್ರಹಣೆ: " + latestReport.water.toFixed(2) + " ಲೀಟರ್/ವರ್ಷ",
        "ಸಾಧ್ಯತೆ: " + latestReport.feasibility,
        "ಕುಟುಂಬದ ಸದಸ್ಯರು: " + latestReport.members,
        "ಪ್ರತಿ ವ್ಯಕ್ತಿಯ ದೈನಂದಿನ ಬಳಕೆ: " + latestReport.dailyUse + " ಲೀಟರ್",
        "ವಾರ್ಷಿಕ ಕುಟುಂಬದ ನೀರಿನ ಬೇಡಿಕೆ: " + latestReport.annualDemand.toFixed(2) + " ಲೀಟರ್",
        "ನೀರಿನ ಬೇಡಿಕೆಯ ಪೂರೈಕೆ ಪ್ರಮಾಣ: " + latestReport.waterCoverage.toFixed(2) + "%",
        "ಸಂಗ್ರಹಣಾ ಸಾಮರ್ಥ್ಯ: " + latestReport.storage + " ಲೀಟರ್",
        "ಟ್ಯಾಂಕ್‌ನ ನೀರು ಸಾಕಾಗುವ ಅವಧಿ: " + latestReport.tankDays.toFixed(1) + " ದಿನಗಳು",
        "ಶಿಫಾರಸುಗಳು:",
        latestReport.recommendation
    ] : [
        "Location: " + latestReport.location,
        "Roof Area: " + latestReport.area + " m2",
        "Annual Rainfall: " + latestReport.rainfall + " mm",
        "Roof Type: " + latestReport.roofType,
        "Estimated Water Collection: " + latestReport.water.toFixed(2) + " litres/year",
        "Feasibility: " + latestReport.feasibility,
        "Family Members: " + latestReport.members,
        "Daily Usage Per Person: " + latestReport.dailyUse + " litres",
        "Annual Household Demand: " + latestReport.annualDemand.toFixed(2) + " litres",
        "Water Demand Coverage: " + latestReport.waterCoverage.toFixed(2) + "%",
        "Storage Capacity: " + latestReport.storage + " litres",
        "Full Tank Supply Duration: " + latestReport.tankDays.toFixed(1) + " days",
        "Recommendations:",
        latestReport.recommendation
    ];

    let y = 40;

    lines.forEach(function(line) {
        let wrapped = doc.splitTextToSize(line, 170);

        if (y + wrapped.length * 7 > 270) {
            doc.addPage();
            y = 20;
        }

        doc.text(wrapped, 20, y);
        y += wrapped.length * 7 + 3;
    });

    doc.setFontSize(9);
    doc.text(
        kn
            ? "ಸೂಚನೆ: ಫಲಿತಾಂಶಗಳು ಅಂದಾಜು ಮಾಹಿತಿಯನ್ನು ಆಧರಿಸಿವೆ."
            : "Note: Results are estimates based on the entered information.",
        20, 280
    );

    doc.save("RainWise_Report.pdf");
}

function changeLanguage() {
    let language = document.getElementById("language").value;

    let elements = document.querySelectorAll("[data-en]");

    elements.forEach(function(element) {
        let translation = element.getAttribute("data-" + language);

        if (translation === null) {
            translation = element.getAttribute("data-en");
        }

        element.innerText = translation;
        if (latestReport !== null) {
    calculateWater();
}
        });

    let placeholders = document.querySelectorAll("[data-en-placeholder]");

    placeholders.forEach(function(element) {
        element.placeholder = element.getAttribute("data-" + language + "-placeholder")
            || element.getAttribute("data-en-placeholder");
    });
}
function openImage(image) {
    document.getElementById("imagePopup").style.display = "flex";
    document.getElementById("popupImage").src = image.src;
}

function closeImage(event) {
    if (
        event.target.id === "imagePopup" ||
        event.target.classList.contains("close-popup")
    ) {
        document.getElementById("imagePopup").style.display = "none";
    }
}
// Load all pages from the location API
async function fetchAllLocations(endpoint) {
    let allData = [];
    let page = 1;
    let totalPages = 1;

    while (page <= totalPages) {
        let response = await fetch(
            `https://lgd-json-api.vercel.app/api/${endpoint}?page=${page}&limit=100`
        );

        if (!response.ok) {
            throw new Error("Unable to load location data");
        }

        let result = await response.json();

        allData = allData.concat(result.data);
        totalPages = result.pagination.pages;
        page++;
    }

    return allData;
}

// Add options to a dropdown
function fillDropdown(id, data, placeholder) {
    let dropdown = document.getElementById(id);

    dropdown.innerHTML = "";

    let firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = placeholder;
    dropdown.appendChild(firstOption);

    data.forEach(item => {
        let option = document.createElement("option");
        option.value = item.code;
        option.textContent = item.name;
        dropdown.appendChild(option);
    });

    dropdown.disabled = false;
}

// Load states
async function loadStates() {
    try {
        let states = await fetchAllLocations("states");
        fillDropdown("state", states, "Select State");
    } catch (error) {
        alert("Unable to load states. Please check your internet connection.");
    }
}

// Load districts
async function loadDistricts() {
    let stateCode = document.getElementById("state").value;

    let districtDropdown = document.getElementById("district");
    let talukDropdown = document.getElementById("taluk");
    let villageDropdown = document.getElementById("village");

    districtDropdown.innerHTML = '<option value="">Loading districts...</option>';
    districtDropdown.disabled = true;

    talukDropdown.innerHTML = '<option value="">Select Taluk</option>';
    talukDropdown.disabled = true;

    villageDropdown.innerHTML = '<option value="">Select Village / Town</option>';
    villageDropdown.disabled = true;

    if (!stateCode) return;

    try {
        let response = await fetch(
            `https://lgd-json-api.vercel.app/api/districts?stateCode=${stateCode}&limit=100`
        );

        let result = await response.json();

        if (!response.ok || !result.data || result.data.length === 0) {
            throw new Error("District data unavailable");
        }

        fillDropdown("district", result.data, "Select District");

    } catch (error) {
        districtDropdown.innerHTML =
            '<option value="">Unable to load districts</option>';

        alert("Districts could not be loaded. Please try again.");
    }
}

// Load taluks
async function loadTaluks() {
    let districtCode = document.getElementById("district").value;

    let talukDropdown = document.getElementById("taluk");
    let villageDropdown = document.getElementById("village");

    talukDropdown.innerHTML =
        '<option value="">Loading Taluks...</option>';
    talukDropdown.disabled = true;

    villageDropdown.innerHTML =
        '<option value="">Select Village / Town</option>';
    villageDropdown.disabled = true;

    if (!districtCode) return;

    try {
        let response = await fetch(
            `https://lgd-json-api.vercel.app/api/subdistricts?districtCode=${districtCode}&limit=100`
        );

        if (!response.ok) {
            throw new Error("Taluk data unavailable");
        }

        let result = await response.json();

        if (!result.data || result.data.length === 0) {
            throw new Error("No Taluks found");
        }

        fillDropdown("taluk", result.data, "Select Taluk");

    } catch (error) {
        console.error(error);

        talukDropdown.innerHTML =
            '<option value="">Unable to load Taluks</option>';

        alert("Unable to load Taluks. Please try again.");
    }
}

// Load villages
async function loadVillages() {
    let talukCode = document.getElementById("taluk").value;
    let villageDropdown = document.getElementById("village");

    villageDropdown.innerHTML =
        '<option value="">Loading Villages...</option>';
    villageDropdown.disabled = true;

    if (!talukCode) return;

    try {
        let response = await fetch(
            `https://api.dharun.dev/v1/lgd/villages?subdistrict=${talukCode}`
        );

        let result = await response.json();

        if (!response.ok) {
            throw new Error("Village data unavailable");
        }

        console.log("Village API response:", result);

        let villages = result.data;

        if (!Array.isArray(villages) || villages.length === 0) {
            throw new Error("No villages found");
        }

        let options = villages.map(item => ({
            code: item.lgdCode ?? item.code ?? item.villageCode,
            name: item.nameEnglish ?? item.name ?? item.villageName
        }));

        options = options.filter(item => item.code && item.name);

        if (options.length === 0) {
            throw new Error("Village field names could not be identified");
        }

        fillDropdown("village", options, "Select Village / Town");

    } catch (error) {
        console.error(error);

        villageDropdown.innerHTML =
            '<option value="">Unable to load villages</option>';

        alert("Village data could not be displayed. Please try again.");
    }
}

// Update the hidden location field
async function updateLocation() {

    let state = document.getElementById("state");
    let district = document.getElementById("district");
    let taluk = document.getElementById("taluk");
    let village = document.getElementById("village");

    let rainfallInput = document.getElementById("rainfall");

    if (!village.value) return;

    let stateName = state.options[state.selectedIndex].text;
    let districtName = district.options[district.selectedIndex].text;
    let talukName = taluk.options[taluk.selectedIndex].text;
    let villageName = village.options[village.selectedIndex].text;

    let location =
        villageName + ", " +
        talukName + ", " +
        districtName + ", " +
        stateName;

    document.getElementById("location").value = location;

    let status = document.getElementById("rainfallStatus");

    if (!status) {
        status = document.createElement("p");
        status.id = "rainfallStatus";
        rainfallInput.insertAdjacentElement("afterend", status);
    }

    let language = document.getElementById("language").value;

status.textContent = language === "kn"
    ? "ಮಳೆಯ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ..."
    : "Finding rainfall information...";

    rainfallInput.value = "";

    try {

        // Find geographical coordinates
        let searchNames = [villageName, talukName, districtName];
let place = null;

for (let name of searchNames) {

    let geoURL =
        "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(name) +
        "&count=20&language=en&format=json";

    let geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) continue;

    let geoData = await geoResponse.json();
    let places = geoData.results || [];

    place = places.find(item =>
        item.country_code === "IN" &&
        item.admin1 &&
        item.admin1.toLowerCase() === stateName.toLowerCase()
    );

    if (place) break;
}

if (!place) throw new Error("Location coordinates not found");

        // Get historical rainfall from 2016 to 2025
        let weatherURL =
            "https://archive-api.open-meteo.com/v1/archive?" +
            "latitude=" + place.latitude +
            "&longitude=" + place.longitude +
            "&start_date=2016-01-01" +
            "&end_date=2025-12-31" +
            "&daily=precipitation_sum" +
            "&timezone=Asia%2FKolkata";

        let weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Rainfall data unavailable");
        }

        let weatherData = await weatherResponse.json();

        let dates = weatherData.daily.time;
        let rainfall = weatherData.daily.precipitation_sum;

        let yearlyTotals = {};

        dates.forEach((date, index) => {

            let year = date.substring(0, 4);

            if (!yearlyTotals[year]) {
                yearlyTotals[year] = 0;
            }

            yearlyTotals[year] += rainfall[index] || 0;

        });

        let yearlyValues = Object.values(yearlyTotals);

        if (yearlyValues.length !== 10) {
            throw new Error("Incomplete historical rainfall data");
        }
        displayRainfallHistory(yearlyTotals);

        let averageRainfall =
            yearlyValues.reduce((sum, value) => sum + value, 0) /
            yearlyValues.length;

        rainfallInput.value = Math.round(averageRainfall);

        status.textContent = language === "kn"
    ? "ಅಂದಾಜು ಸರಾಸರಿ ವಾರ್ಷಿಕ ಮಳೆ: " + Math.round(averageRainfall) + " ಮಿ.ಮೀ. (2016–2025). ನೀವು ಈ ಮೌಲ್ಯವನ್ನು ಬದಲಾಯಿಸಬಹುದು."
    : "Estimated average annual rainfall: " + Math.round(averageRainfall) + " mm (2016–2025). You can edit this value.";

    } catch (error) {

        console.error(error);

        status.textContent = language === "kn"
    ? "ಸ್ವಯಂಚಾಲಿತ ಮಳೆಯ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮಳೆಯ ಪ್ರಮಾಣವನ್ನು ಕೈಯಾರೆ ನಮೂದಿಸಿ."
    : "Automatic rainfall data unavailable. Please enter rainfall manually.";

    }
}

// Load states when the page opens
loadStates();

let rainfallHistoryChart;

function displayRainfallHistory(yearlyTotals) {

    let years = Object.keys(yearlyTotals).sort();

    let values = years.map(year => yearlyTotals[year]);

    let highest = Math.max(...values);
    let lowest = Math.min(...values);

    let highestYear = years[values.indexOf(highest)];
    let lowestYear = years[values.indexOf(lowest)];

    let average = values.reduce((a, b) => a + b, 0) / values.length;

    let kn = document.getElementById("language").value === "kn";

    if (rainfallHistoryChart) {
        rainfallHistoryChart.destroy();
    }

    rainfallHistoryChart = new Chart(
        document.getElementById("rainfallHistoryChart"),
        {
            type: "bar",

            data: {
                labels: years,

                datasets: [{
                    label: kn ? "ವಾರ್ಷಿಕ ಮಳೆ (ಮಿಮೀ)" : "Annual Rainfall (mm)",
                    data: values,
                    backgroundColor: "#087f70",
                    borderRadius: 6
                }]
            },

            options: {
                responsive: true,

                plugins: {
                    title: {
                        display: true,
                        text: kn ? "10 ವರ್ಷಗಳ ಮಳೆಯ ಇತಿಹಾಸ" : "10-Year Rainfall History"
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: kn ? "ಮಳೆ (ಮಿಮೀ)" : "Rainfall (mm)"
                        }
                    }
                }
            }
        }
    );

    document.getElementById("rainfallStatistics").innerHTML =
        "<p>" + (kn ? "ಸರಾಸರಿ ವಾರ್ಷಿಕ ಮಳೆ: " : "Average Annual Rainfall: ") + average.toFixed(2) + " mm</p>" +
        "<p>" + (kn ? "ಅತಿ ಹೆಚ್ಚು ಮಳೆ: " : "Highest Rainfall: ") + highest + " mm (" + highestYear + ")</p>" +
        "<p>" + (kn ? "ಅತಿ ಕಡಿಮೆ ಮಳೆ: " : "Lowest Rainfall: ") + lowest + " mm (" + lowestYear + ")</p>";
}
function startGuide() {
    let assessment = document.getElementById("guideAssessment");

    assessment.style.display = "block";
}
function continueGuide() {

    let area = parseFloat(document.getElementById("guideRoofArea").value);
    let roof = document.getElementById("guideRoofType").value;
    let space = document.getElementById("guideSpace").value;
    let purpose = document.getElementById("guidePurpose").value;

    let kn = document.getElementById("language").value === "kn";

    if (!area || area <= 0 || !roof || !space || !purpose) {
        alert(kn
            ? "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಸರಿಯಾಗಿ ಭರ್ತಿ ಮಾಡಿ."
            : "Please fill in all the details correctly.");
        return;
    }

    let recommendation = "";

    if (purpose === "storage") {
        recommendation = kn
            ? "ಶಿಫಾರಸು ಮಾಡಿದ ವ್ಯವಸ್ಥೆ: ಮೇಲ್ಛಾವಣಿ ಮಳೆನೀರು ಸಂಗ್ರಹಣೆ."
            : "Recommended System: Rooftop Rainwater Storage.";
    }
    else if (purpose === "recharge") {
        recommendation = kn
            ? "ಶಿಫಾರಸು ಮಾಡಿದ ವ್ಯವಸ್ಥೆ: ಅಂತರ್ಜಲ ಮರುಪೂರಣ."
            : "Recommended System: Groundwater Recharge.";
    }
    else {
        recommendation = kn
            ? "ಶಿಫಾರಸು ಮಾಡಿದ ವ್ಯವಸ್ಥೆ: ನೀರಿನ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಅಂತರ್ಜಲ ಮರುಪೂರಣ."
            : "Recommended System: Combined Storage and Groundwater Recharge.";
    }

    if (space === "small") {
        recommendation += kn
            ? "<p>ಲಭ್ಯವಿರುವ ಸ್ಥಳ ಕಡಿಮೆ ಇದೆ. ಸಣ್ಣ ಸಂಗ್ರಹಣಾ ತೊಟ್ಟಿ ಅಥವಾ ತಜ್ಞರಿಂದ ಪರಿಶೀಲಿಸಲಾದ ಮರುಪೂರಣ ವ್ಯವಸ್ಥೆಯನ್ನು ಪರಿಗಣಿಸಿ.</p>"
            : "<p>Available space is limited. Consider a compact storage tank or a professionally assessed recharge solution.</p>";
    }
    else if (space === "medium") {
        recommendation += kn
            ? "<p>ಸೂಕ್ತ ಸಂಗ್ರಹಣೆ ಅಥವಾ ಮರುಪೂರಣ ವ್ಯವಸ್ಥೆಗೆ ಮಧ್ಯಮ ಪ್ರಮಾಣದ ಸ್ಥಳ ಲಭ್ಯವಿದೆ.</p>"
            : "<p>Moderate space is available for a suitable storage or recharge arrangement.</p>";
    }
    else {
        recommendation += kn
            ? "<p>ಸ್ಥಳದ ಪರಿಸ್ಥಿತಿಗೆ ಅನುಗುಣವಾಗಿ ದೊಡ್ಡ ಸಂಗ್ರಹಣೆ ಅಥವಾ ಮರುಪೂರಣ ವ್ಯವಸ್ಥೆಯನ್ನು ಪರಿಗಣಿಸಬಹುದು.</p>"
            : "<p>Larger space may allow a bigger storage or recharge arrangement, subject to site conditions.</p>";
    }

    let roofNames = {
        concrete: kn ? "ಕಾಂಕ್ರೀಟ್" : "Concrete",
        metal: kn ? "ಲೋಹದ ಮೇಲ್ಛಾವಣಿ" : "Metal",
        tiled: kn ? "ಹಂಚಿನ ಮೇಲ್ಛಾವಣಿ" : "Tiled"
    };

    recommendation +=
        "<p>" + (kn ? "ಮೇಲ್ಛಾವಣಿಯ ವಿಸ್ತೀರ್ಣ: " : "Roof Area: ") +
        area + " m²</p>";

    recommendation +=
        "<p>" + (kn ? "ಮೇಲ್ಛಾವಣಿಯ ವಿಧ: " : "Roof Type: ") +
        roofNames[roof] + "</p>";

    document.getElementById("guideResult").innerHTML =
        "<h3>" +
        (kn ? "ನಿಮ್ಮ ಪ್ರಾಥಮಿಕ ಶಿಫಾರಸು" : "Your Initial Recommendation") +
        "</h3>" + recommendation;

        document.getElementById("constructionSteps").style.display = "block";

        let materials = "";

if (purpose === "storage") {
    materials = kn
        ? ["ಮಳೆನೀರು ಸಂಗ್ರಹಣಾ ಕಾಲುವೆಗಳು", "ಡೌನ್‌ಪೈಪ್‌ಗಳು", "ಎಲೆಗಳ ಜಾಲರಿ", "ಮೊದಲ ಮಳೆನೀರಿನ ಬೇರ್ಪಡಿಸುವ ಸಾಧನ", "ನೀರಿನ ಫಿಲ್ಟರ್", "ಸಂಗ್ರಹಣಾ ತೊಟ್ಟಿ", "ಹೆಚ್ಚುವರಿ ನೀರಿನ ಹೊರಹರಿವಿನ ಪೈಪ್"]
        : ["Rainwater gutters", "Downpipes", "Leaf mesh", "First-flush diverter", "Water filter", "Storage tank", "Overflow pipe"];
}
else if (purpose === "recharge") {
    materials = kn
        ? ["ಮಳೆನೀರು ಸಂಗ್ರಹಣಾ ಕಾಲುವೆಗಳು", "ಡೌನ್‌ಪೈಪ್‌ಗಳು", "ಎಲೆಗಳ ಜಾಲರಿ", "ಮೊದಲ ಮಳೆನೀರಿನ ಬೇರ್ಪಡಿಸುವ ಸಾಧನ", "ಮರಳು ಮತ್ತು ಜಲ್ಲಿಕಲ್ಲಿನ ಫಿಲ್ಟರ್", "ಸೂಕ್ತ ಮರುಪೂರಣ ರಚನೆ"]
        : ["Rainwater gutters", "Downpipes", "Leaf mesh", "First-flush diverter", "Sand and gravel filter", "Suitable groundwater recharge structure"];
}
else {
    materials = kn
        ? ["ಮಳೆನೀರು ಸಂಗ್ರಹಣಾ ಕಾಲುವೆಗಳು", "ಡೌನ್‌ಪೈಪ್‌ಗಳು", "ಎಲೆಗಳ ಜಾಲರಿ", "ಮೊದಲ ಮಳೆನೀರಿನ ಬೇರ್ಪಡಿಸುವ ಸಾಧನ", "ನೀರಿನ ಫಿಲ್ಟರ್", "ಸಂಗ್ರಹಣಾ ತೊಟ್ಟಿ", "ಹೆಚ್ಚುವರಿ ನೀರಿನ ಹೊರಹರಿವಿನ ಪೈಪ್", "ಸೂಕ್ತ ಮರುಪೂರಣ ರಚನೆ"]
        : ["Rainwater gutters", "Downpipes", "Leaf mesh", "First-flush diverter", "Water filter", "Storage tank", "Overflow pipe", "Suitable groundwater recharge structure"];
}

document.getElementById("materialsList").innerHTML =
    "<h3>" + (kn ? "ಅಗತ್ಯವಿರುವ ಸಾಮಗ್ರಿಗಳು" : "Materials Required") + "</h3>" +
    "<ul>" + materials.map(item => "<li>" + item + "</li>").join("") + "</ul>" +
    "<p>" + (kn
        ? "ಸೂಚನೆ: ನಿಖರವಾದ ಗಾತ್ರ ಮತ್ತು ಪ್ರಮಾಣವು ಸ್ಥಳದ ಪರಿಶೀಲನೆ ಹಾಗೂ ವ್ಯವಸ್ಥೆಯ ವಿನ್ಯಾಸವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ."
        : "Note: Exact sizes and quantities depend on site inspection and system design.") + "</p>";
}
async function sendQuestion() {

    let input = document.getElementById("chatQuestion");
    let question = input.value.trim();

    if (question === "") return;

    let language = document.getElementById("language").value;
    let messages = document.getElementById("chatMessages");

    // Display user's question
    let userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = question;
    messages.appendChild(userMessage);

    input.value = "";

    // Display loading message
    let loading = document.createElement("div");
    loading.className = "bot-message";
    loading.textContent = language === "kn"
        ? "ಉತ್ತರ ಹುಡುಕಲಾಗುತ್ತಿದೆ..."
        : "Thinking...";
    messages.appendChild(loading);

    messages.scrollTop = messages.scrollHeight;

    try {

        let response = await fetch("/api/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question,
                language: language
            })
        });

        let data = await response.json();

        loading.textContent = data.answer || data.error || "No answer received.";

    } catch (error) {

        loading.textContent = language === "kn"
            ? "ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸರ್ವರ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ."
            : "Unable to connect. Please check whether the server is running.";

    }

    messages.scrollTop = messages.scrollHeight;
}
function startVoiceInput() {

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice input is not supported in this browser. Please use Chrome.");
        return;
    }

    const recognition = new SpeechRecognition();

    const voiceLanguage =
        document.getElementById("voiceLanguage").value;

    recognition.lang = voiceLanguage;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function () {
        document.getElementById("chatQuestion").placeholder =
            voiceLanguage === "kn-IN"
            ? "ಕೇಳಲಾಗುತ್ತಿದೆ..."
            : "Listening...";
    };

    recognition.onresult = function (event) {
        const spokenText = event.results[0][0].transcript;

        document.getElementById("chatQuestion").value = spokenText;

        document.getElementById("chatQuestion").placeholder =
    voiceLanguage === "kn-IN"
    ? "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ..."
    : "Type your question...";
    };

    recognition.onerror = function (event) {
    alert("Voice error: " + event.error);
    console.log("Voice recognition error:", event.error);
};

    recognition.start();
}