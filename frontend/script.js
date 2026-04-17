
/* 📝 SIGNUP */
function signup() {

    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if(u === "" || p === "") {
        alert("Please fill all fields ⚠️");
        return;
    }

    // Save data in browser
    localStorage.setItem("username", u);
    localStorage.setItem("password", p);

    alert("Signup Successful ✅");

    // Redirect to login page
    window.location.href = "login.html";
}
/* 🔐 LOGIN */
function login() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    let su = localStorage.getItem("username");
    let sp = localStorage.getItem("password");

    if(u === su && p === sp) {
        alert("Login Success ✅");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid ❌");
    }
}

/* 🌱 CROP RECOMMENDATION */
function recommend() {

    let soil = document.getElementById("soil").value;
    let ph = parseFloat(document.getElementById("ph").value);
    let moisture = parseFloat(document.getElementById("moisture").value);
    let temp = parseFloat(document.getElementById("temp").value);

    let crop = "";
    let details = "";

    if (soil === "loamy" && ph >= 6 && ph <= 7.5 && moisture > 50) {
        crop = "🌾 Wheat / Sugarcane / Cotton";
        details = "High yield expected. Good soil fertility.";
    }
    else if (soil === "clay" && moisture > 60 && temp > 25) {
        crop = "🌾 Rice / Jute";
        details = "Suitable for water-rich conditions.";
    }
    else if (soil === "sandy" && temp > 20 && moisture < 50) {
        crop = "🌽 Maize / Millets / Groundnut";
        details = "Fast-growing crops recommended.";
    }
    else {
        crop = "🌱 Mixed Crops";
        details = "Improve soil nutrients and irrigation.";
    }

    document.getElementById("result").innerText = crop;
    document.getElementById("details").innerText = details;
}

/* 📷 IMAGE PREVIEW */
function preview(e) {
    let img = document.getElementById("img");
    img.src = URL.createObjectURL(e.target.files[0]);
    img.style.display = "block";
}

/* 🌦️ WEATHER */
async function getWeather() {

    let city = document.getElementById("city").value.trim();

    if(city === "") {
        document.getElementById("weatherResult").innerText = "⚠️ Please enter city name";
        return;
    }

    let apiKey = "4796ef3e2e6005f5b167a72f2e403111";

    // 🔥 Removed ,IN (this was causing issue sometimes)
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let res = await fetch(url);
        let data = await res.json();

        console.log(data); // debug

        if(data.cod == 200) {
            document.getElementById("weatherResult").innerText =
            "🌡 Temp: " + data.main.temp + "°C\n" +
            "🌥 Condition: " + data.weather[0].description + "\n" +
            "💧 Humidity: " + data.main.humidity + "%";
        } else {
            document.getElementById("weatherResult").innerText =
            "❌ " + data.message;
        }

    } catch (error) {
        document.getElementById("weatherResult").innerText =
        "⚠️ Network Error";
    }
}

/* 💬 CHATBOT */
function send() {
    let msg = document.getElementById("msg").value.toLowerCase();
    let box = document.getElementById("chatbox");

    let reply = "";

    if(msg.includes("soil")) reply = "Loamy soil is best for wheat.";
    else if(msg.includes("rice")) reply = "Rice needs high water.";
    else if(msg.includes("fertilizer")) reply = "Use NPK fertilizers.";
    else reply = "Ask agriculture related question.";

    box.innerHTML += "<p>You: " + msg + "</p>";
    box.innerHTML += "<p>AI: " + reply + "</p>";
}
function getPrices() {

    let city = document.getElementById("city").value.toLowerCase();
    let result = document.getElementById("marketResult");

    result.innerHTML = "";

    // 🌾 Common crops (ALL INDIA)
    let crops = [
        "Wheat 🌾",
        "Rice 🌾",
        "Maize 🌽",
        "Cotton 🌿",
        "Sugarcane 🍬",
        "Soybean 🌱",
        "Groundnut 🥜",
        "Tur Dal 🌾"
    ];

    // 🎲 Generate random realistic price
    function randomPrice(min, max) {
        return Math.floor(Math.random() * (max - min) + min);
    }

    crops.forEach(crop => {

        let price = "";

        if(crop.includes("Sugarcane")) {
            price = "₹" + randomPrice(2500, 3500) + " / ton";
        } else {
            price = "₹" + randomPrice(1500, 7000) + " / quintal";
        }

        result.innerHTML += `
        <div class="card">
            <h3>${crop}</h3>
            <p>${price}</p>
            <small>📍 ${city}</small>
        </div>
        `;
    });
}
function detectDisease() {

    let input = document.getElementById("symptoms").value.toLowerCase();

    let disease = "";
    let symptoms = "";
    let solution = "";
    let prevention = "";

    if(input.includes("yellow") || input.includes("leaf")) {
        disease = "🌿 Leaf Spot Disease";
        symptoms = "Yellow or brown spots on leaves.";
        solution = "Use fungicide spray regularly.";
        prevention = "Avoid overwatering and maintain plant hygiene.";
    }
    else if(input.includes("white") || input.includes("powder")) {
        disease = "🍂 Powdery Mildew";
        symptoms = "White powder-like substance on leaves.";
        solution = "Apply sulfur-based pesticide.";
        prevention = "Ensure proper air circulation.";
    }
    else if(input.includes("rust") || input.includes("orange")) {
        disease = "🍁 Rust Disease";
        symptoms = "Orange or rust-colored spots.";
        solution = "Use copper fungicide.";
        prevention = "Remove infected leaves early.";
    }
    else {
        disease = "🌱 Unknown Disease";
        symptoms = "Symptoms not recognized.";
        solution = "Consult agriculture expert.";
        prevention = "Maintain proper irrigation and soil health.";
    }

    document.getElementById("diseaseName").innerText = "Disease: " + disease;
    document.getElementById("symptomOut").innerText = "Symptoms: " + symptoms;
    document.getElementById("solution").innerText = "Solution: " + solution;
    document.getElementById("prevention").innerText = "Prevention: " + prevention;
}