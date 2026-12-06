// =========================================
// AI SOS ALERT SYSTEM
// script.js (PART 1)
// Login + Register + Dashboard
// =========================================

// ==========================
// LOGIN PAGE
// ==========================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();

        let savedEmail = localStorage.getItem("email");
        let savedPassword = localStorage.getItem("password");
        let savedName = localStorage.getItem("name");

        if (email === savedEmail && password === savedPassword) {

            localStorage.setItem("username", savedName);

            alert("✅ Login Successful!");

            window.location.href = "/dashboard";

        } else {

            alert("❌ Invalid Email or Password!");

        }

    });

}


// ==========================
// REGISTER PAGE
// ==========================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("regEmail").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let password = document.getElementById("regPassword").value.trim();
        let confirm = document.getElementById("confirmPassword").value.trim();

        if (password !== confirm) {

            alert("Passwords do not match!");

            return;

        }

        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("phone", phone);
        localStorage.setItem("password", password);

        alert("✅ Registration Successful!");

        window.location.href = "/login";

    });

}


// ==========================
// DASHBOARD
// ==========================

const username = document.getElementById("username");

if (username) {

    username.innerHTML =
    localStorage.getItem("username") || "User";

}


// =========================================
// PART 1 END
// =========================================
// =========================================
// PART 2
// SOS + GPS
// =========================================

// SOS Mode
let isSOS = false;

// Current Google Maps Link
let currentMapLink = "";

// ==========================
// SOS PAGE
// ==========================

const sosBtn = document.getElementById("sosBtn");

if (sosBtn) {

    sosBtn.addEventListener("click", startSOS);

}

function startSOS() {

    isSOS = true;

    let status = document.getElementById("status");
    let alarm = document.getElementById("alarm");

    let count = 5;

    sosBtn.disabled = true;
    sosBtn.innerHTML = count;

    let timer = setInterval(() => {

        count--;

        sosBtn.innerHTML = count;

        if (count === 0) {

            clearInterval(timer);

            status.innerHTML = "🚨 EMERGENCY ACTIVATED";
            status.style.color = "red";
            status.style.fontWeight = "bold";

            sosBtn.innerHTML = "SOS";
            sosBtn.disabled = false;

            if (alarm) {

                alarm.play();

            }

            if (navigator.vibrate) {

                navigator.vibrate([500,300,500,300,500]);

            }

            getLocation();

        }

    },1000);

}


// ==========================
// GPS
// ==========================

function getLocation(){

    const gpsStatus = document.getElementById("gpsStatus");

    if(gpsStatus){

        gpsStatus.innerHTML="🟡 Searching...";
        gpsStatus.style.color="yellow";

    }

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(showPosition,showError);

    }else{

        alert("Geolocation is not supported.");

    }

}


function showPosition(position){

    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    currentMapLink =
    "https://www.google.com/maps?q="+latitude+","+longitude;

    const location=document.getElementById("location");

    if(location){

        location.innerHTML=

        "<b>Latitude :</b> "+latitude+

        "<br><b>Longitude :</b> "+longitude+

        "<br><br>"+

        "<iframe width='100%' height='300' style='border:0;border-radius:15px;' src='https://maps.google.com/maps?q="+latitude+","+longitude+"&z=15&output=embed'></iframe>";

    }

    if(document.getElementById("lat")){

        document.getElementById("lat").innerHTML=
        latitude.toFixed(6);

    }

    if(document.getElementById("lon")){

        document.getElementById("lon").innerHTML=
        longitude.toFixed(6);

    }

    if(document.getElementById("time")){

        document.getElementById("time").innerHTML=
        new Date().toLocaleTimeString();

    }

    const gpsStatus=document.getElementById("gpsStatus");

    if(gpsStatus){

        gpsStatus.innerHTML="🟢 Connected";
        gpsStatus.style.color="#00ff99";

    }

    // WhatsApp ONLY from SOS page

    if(isSOS){

        isSOS=false;

        let phone=localStorage.getItem("phone");

        if(phone){

            let message=
            "🚨 EMERGENCY ALERT!\n\n"+
            "I need immediate help.\n\n"+
            "My Live Location:\n"+
            currentMapLink;

            window.location.href=
            "https://wa.me/"+phone+
            "?text="+encodeURIComponent(message);

        }

    }

}

function showError(error){

    switch(error.code){

        case error.PERMISSION_DENIED:
            alert("Location Permission Denied");
            break;

        case error.POSITION_UNAVAILABLE:
            alert("Location Not Available");
            break;

        case error.TIMEOUT:
            alert("Location Request Timed Out");
            break;

        default:
            alert("Unknown Error");

    }

}
// =========================================
// PART 3
// Google Maps + Share + Hospital + Profile
// =========================================

// ==========================
// OPEN GOOGLE MAPS BUTTON
// ==========================

const mapsBtn = document.getElementById("mapsBtn");

if (mapsBtn) {

    mapsBtn.addEventListener("click", function () {

        if (currentMapLink !== "") {

            window.open(currentMapLink, "_blank");

        } else {

            alert("Please get your location first.");

        }

    });

}


// ==========================
// SHARE LOCATION BUTTON
// ==========================

const shareBtn = document.getElementById("shareBtn");

if (shareBtn) {

    shareBtn.addEventListener("click", function () {

        if (currentMapLink === "") {

            alert("Please get your location first.");

            return;

        }

        if (navigator.share) {

            navigator.share({

                title: "My Live Location",

                text: "Here is my live location",

                url: currentMapLink

            });

        } else {

            navigator.clipboard.writeText(currentMapLink);

            alert("📍 Location copied successfully!");

        }

    });

}


// ==========================
// HOSPITAL PAGE
// ==========================

if (window.location.pathname === "/health") {

    const hospitalCards = document.querySelectorAll(".card");

    hospitalCards.forEach(card => {

        card.addEventListener("click", function () {

            const hospital = this.querySelector("h2").innerText;

            window.open(

                "https://www.google.com/maps/search/" +

                encodeURIComponent(hospital),

                "_blank"

            );

        });

    });

}


// ==========================
// HOSPITAL BUTTON
// ==========================

const hospitalBtn = document.getElementById("hospitalBtn");

if (hospitalBtn) {

    hospitalBtn.addEventListener("click", function () {

        window.location.href = "/health";

    });

}


// ==========================
// PROFILE PAGE
// ==========================

function saveProfile() {

    alert("✅ Profile Saved Successfully!");

}


// =========================================
// END OF SCRIPT.JS
// =========================================

console.log("✅ AI SOS Alert System Loaded Successfully");