// ============================
// GLOBAL VARIABLES
// ============================

let latitude = null;
let longitude = null;
let map;
let mapInitialized = false;
let sosTriggered = false; // 🔥 prevents multiple triggers

const safePlaces = [
    { name: "Police Station", lat: 17.3860, lng: 78.4870 },
    { name: "City Hospital", lat: 17.3875, lng: 78.4855 }
];

const warningDiv = document.getElementById("riskWarning");

// ============================
// 📍 GET LOCATION
// ============================

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(position) {
        latitude = position.coords.latitude;
        longitude = position.coords.longitude;

        document.getElementById("lat").innerText = latitude;
        document.getElementById("lon").innerText = longitude;
    });
}

// ============================
// 🚨 MAIN SOS FUNCTION
// ============================

function triggerSOS() {

    // 🔥 Prevent multiple triggers (voice + click + tap)
    if (sosTriggered) return;
    sosTriggered = true;

    if (!latitude || !longitude) {
        console.log("Location not available");
        return;
    }

    console.log("🚨 SOS TRIGGERED");

    // 🔊 Siren
    const audio = new Audio("https://www.soundjay.com/button/beep-07.wav");
    audio.loop = true;
    audio.play();

    // 📩 Send alert to backend
    fetch("http://localhost:8080/alerts/1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            message: "SOS at: " + latitude + ", " + longitude,
            status: "ACTIVE"
        })
    });

    

    // 🗺 Load Map ONLY NOW
    initMap(latitude, longitude);

    // ⚠ Risk detection
    checkRiskZones(latitude, longitude);
    
}

// ============================
// 🔘 SOS BUTTON
// ============================

document.getElementById("sosBtn").addEventListener("click", triggerSOS);

// ============================
// 👆 TRIPLE TAP
// ============================

let tapCount = 0;
let tapTimer;

document.body.addEventListener("click", function() {

    tapCount++;

    if (tapCount === 1) {
        tapTimer = setTimeout(() => tapCount = 0, 800);
    }

    if (tapCount === 3) {
        clearTimeout(tapTimer);
        tapCount = 0;
        triggerSOS();
    }
});

// ============================
// 🎤 VOICE SOS
// ============================

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {

    
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognition.onresult = function(event) {

        const transcript =
            event.results[event.results.length - 1][0]
            .transcript.toLowerCase();

        console.log("Heard:", transcript);

        if (transcript.includes("help me") || transcript.includes("sos")) {
            triggerSOS();
        }
    };

    recognition.start();
}

// ============================
// 🗺 MAP
// ============================

function initMap(lat, lng) {

    if (mapInitialized) return;
    mapInitialized = true;

    map = L.map("map").setView([lat, lng], 15);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap"
    }).addTo(map);

    L.marker([lat, lng]).addTo(map)
        .bindPopup("Your Location")
        .openPopup();
}

// ============================
// ⚠ RISK ZONES
// ============================
    async function checkRiskZones(userLat, userLng) {

    const response = await fetch("http://localhost:8080/zones");
    const zones = await response.json();

    let isDanger = false;

    const statusDiv = document.getElementById("zoneStatus");

    zones.forEach(zone => {

        // 🔴 Draw zone circle
        let color = "red";
let fillColor = "#ff0000";

if (zone.riskLevel === "MODERATE") {
    color = "orange";
    fillColor = "#ffa500";
}

L.circle([zone.latitude, zone.longitude], {
    color: color,
    fillColor: fillColor,
    fillOpacity: 0.4,
    radius: zone.radius
}).addTo(map)
.bindPopup(zone.zoneName + " (" + zone.riskLevel + ")");

        const distance = getDistance(
            userLat,
            userLng,
            zone.latitude,
            zone.longitude
        );

        if (distance <= zone.radius) {
            isDanger = true;   // 🔥 VERY IMPORTANT

    warningDiv.classList.remove("hidden");

    if (zone.riskLevel === "HIGH") {

        console.log("🔴 HIGH RISK DETECTED");

        // 🚨 ONLY HERE alerts should trigger
        sendEmergencyNotifications();

        warningDiv.innerText = "🔴 HIGH RISK ZONE";

    } else {

        console.log("🟠 MODERATE RISK");

        warningDiv.innerText = "🟠 MODERATE RISK ZONE";
    }

    // 🏥 Suggest safe place
    suggestNearestSafePlace(userLat, userLng);
}

    });
if (!isDanger) {
    warningDiv.innerText = "🟢 SAFE ZONE";
}
    // 🟢 If safe
    if (!isDanger) {

        statusDiv.innerText = "SAFE ZONE";
        statusDiv.classList.remove("danger");
        statusDiv.classList.add("safe");
    }
}


// ============================
// 📏 DISTANCE
// ============================

function getDistance(lat1, lon1, lat2, lon2) {

    const R = 6371000;

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

// ============================
// 🏥 SAFE PLACE
// ============================

function suggestNearestSafePlace(userLat, userLng) {

    let nearest = null;
    let minDistance = Infinity;

    safePlaces.forEach(place => {

        const distance = getDistance(userLat, userLng, place.lat, place.lng);

        if (distance < minDistance) {
            minDistance = distance;
            nearest = place;
        }
    });

    if (nearest) {

        L.marker([nearest.lat, nearest.lng])
            .addTo(map)
            .bindPopup("🏥 Nearest: " + nearest.name)
            .openPopup();
    }
}

// ============================
// 📩 CONTACTS
// ============================


function sendEmergencyNotifications() {

    const contacts = [
        { name: "Mom", phone: "9876543210" },
        { name: "Friend", phone: "9999999999" }
    ];

    const logBox = document.getElementById("emergencyLog");
    const logList = document.getElementById("logList");

    // Show log panel
    logBox.style.display = "block";
    logList.innerHTML = "";

    contacts.forEach(contact => {

        // SMS
        const sms = document.createElement("li");
        sms.innerText = "📩 SMS sent to " + contact.name + " (" + contact.phone + ")";
        logList.appendChild(sms);

        // Call
        const call = document.createElement("li");
        call.innerText = "📞 Calling " + contact.name;
        logList.appendChild(call);

        // Location
        const loc = document.createElement("li");
        loc.innerText = "📍 Location shared: https://maps.google.com/?q=" + latitude + "," + longitude;
        logList.appendChild(loc);

        // Console (backup proof)
        console.log(sms.innerText);
        console.log(call.innerText);
        console.log(loc.innerText);
    });

    showNotification("Emergency alerts sent to contacts!");
}
function showNotification(message) {

    let box = document.createElement("div");

    box.innerText = message;
    box.style.position = "fixed";
    box.style.bottom = "20px";
    box.style.right = "20px";
    box.style.background = "red";
    box.style.color = "white";
    box.style.padding = "15px";
    box.style.borderRadius = "10px";

    document.body.appendChild(box);

    setTimeout(() => {
        box.remove();
    }, 3000);
}