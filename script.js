
/* =========================================
   SHUBHO CSC - COMPLETE RESPONSIVE JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Menu link click করলে Menu বন্ধ হবে
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =========================================
   2. SERVICE LIST
========================================= */

const serviceList = [

    {id:"lic", icon:"🛡️", en:"LIC & Insurance", bn:"এলআইসি ও বীমা", desc:"Life, Health & Motor Insurance | জীবন, স্বাস্থ্য ও গাড়ির বীমা"},

    {id:"printing", icon:"🖨️", en:"Printing Services", bn:"প্রিন্টিং পরিষেবা", desc:"Print, Scan & Lamination | প্রিন্ট, স্ক্যান ও ল্যামিনেশন"},

    {id:"pan", icon:"🪪", en:"PAN Card", bn:"প্যান কার্ড", desc:"Apply & Download | আবেদন ও ডাউনলোড"},

    {id:"voter", icon:"🗳️", en:"Voter Card", bn:"ভোটার কার্ড", desc:"Registration & Update | নতুন আবেদন ও সংশোধন"},

    {id:"aadhaar", icon:"🆔", en:"Aadhaar Services", bn:"আধার পরিষেবা", desc:"Aadhaar & eKYC | আধার ও ই-কেওয়াইসি"},

    {id:"banking", icon:"🏦", en:"Banking & CSP", bn:"ব্যাংকিং ও সিএসপি", desc:"AEPS & Micro ATM | ডিজিটাল ব্যাংকিং"},

    {id:"education", icon:"🎓", en:"Digital Education", bn:"ডিজিটাল শিক্ষা", desc:"Online Learning | অনলাইন শিক্ষা"},

    {id:"online", icon:"💻", en:"Online Services", bn:"অনলাইন পরিষেবা", desc:"Form Fill-up & More | অনলাইন ফর্ম ও অন্যান্য কাজ"},

    {id:"ration", icon:"🍚", en:"Ration Card", bn:"রেশন কার্ড", desc:"Apply & Correction | আবেদন ও সংশোধন"},

    {id:"certificate", icon:"📜", en:"Certificates", bn:"বিভিন্ন সার্টিফিকেট", desc:"Income, Caste & Others | আয়, জাতি ও অন্যান্য"},

    {id:"land", icon:"🏡", en:"Land Services", bn:"জমি সংক্রান্ত পরিষেবা", desc:"Land Records & Khatiyan | জমির রেকর্ড ও খতিয়ান"},

    {id:"driving", icon:"🚘", en:"Driving Licence", bn:"ড্রাইভিং লাইসেন্স", desc:"Apply & Renewal | আবেদন ও নবীকরণ"},

    {id:"udyam", icon:"🏢", en:"Udyam Registration", bn:"উদ্যম রেজিস্ট্রেশন", desc:"MSME Registration | ক্ষুদ্র ব্যবসার নিবন্ধন"},

    {id:"gst", icon:"🧾", en:"GST & ITR", bn:"জিএসটি ও আয়কর", desc:"Tax Filing Assistance | কর জমার সহায়তা"},

    {id:"travel", icon:"✈️", en:"Travel Services", bn:"ভ্রমণ পরিষেবা", desc:"Ticket Booking | টিকিট বুকিং"},

    {id:"photo", icon:"📸", en:"Photo & CV", bn:"ছবি ও বায়োডাটা", desc:"Passport Photo & Resume | পাসপোর্ট ছবি ও সিভি"}

];


/* =========================================
   3. DISPLAY SERVICE CARDS
========================================= */

const servicesGrid = document.getElementById("servicesGrid");

if (servicesGrid) {

    servicesGrid.innerHTML = serviceList.map(function(service) {

        return `

            <a class="service-card"
               href="service-details.html?service=${service.id}"
               aria-label="${service.en} details">

                <div class="service-icon">
                    ${service.icon}
                </div>

                <div class="service-card-info">

                    <h3>${service.en}</h3>

                    <h4 class="service-bn">${service.bn}</h4>

                    <p>${service.desc}</p>

                </div>

                <span class="service-arrow">&#10095;</span>

            </a>

        `;

    }).join("");

}


/* =========================================
   4. WEBSITE SEARCH
========================================= */

function searchWebsite() {

    const input = document.getElementById("siteSearch");

    if (!input) return;

    const searchText = input.value.trim().toLowerCase();

    if (!searchText) {

        input.focus();
        return;

    }

    const sections = document.querySelectorAll(
        "section, footer, .info-panel"
    );

    for (const section of sections) {

        if (section.innerText.toLowerCase().includes(searchText)) {

            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            return;

        }

    }

    alert("দুঃখিত! এই বিষয়টি ওয়েবসাইটে পাওয়া যায়নি।");

}

const siteSearch = document.getElementById("siteSearch");

if (siteSearch) {

    siteSearch.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            event.preventDefault();
            searchWebsite();

        }

    });

}

window.searchWebsite = searchWebsite;


/* =========================================
   5. SERVICE CARD SEARCH
========================================= */

function searchServices() {

    const input = document.getElementById("siteSearch");

    if (!input || !servicesGrid) return;

    const query = input.value.trim().toLowerCase();

    document.querySelectorAll(".service-card").forEach(function(card) {

        const text = card.innerText.toLowerCase();

        card.style.display =
            query === "" || text.includes(query) ? "flex" : "none";

    });

    const servicesSection = document.getElementById("services");

    if (servicesSection) {

        servicesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}

window.searchServices = searchServices;


/* =========================================
   6. MAIN BANNER SLIDER
========================================= */

let currentSlide = 0;

const slides = document.querySelectorAll(
    ".hero-slider .hero-slide"
);

let sliderTimer = null;


/* SHOW BANNER */

function showSlide(index) {

    if (slides.length === 0) return;

    slides.forEach(function(slide) {

        slide.classList.remove("active");

    });

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");

}


/* AUTOMATIC BANNER */

function restartSlider() {

    clearInterval(sliderTimer);

    if (slides.length > 1) {

        sliderTimer = setInterval(function() {

            showSlide(currentSlide + 1);

        }, 7000);

    }

}


/* NEXT BANNER */

function nextSlide() {

    if (slides.length <= 1) return;

    showSlide(currentSlide + 1);

    restartSlider();

}


/* PREVIOUS BANNER */

function prevSlide() {

    if (slides.length <= 1) return;

    showSlide(currentSlide - 1);

    restartSlider();

}


/* START BANNER */

if (slides.length > 0) {

    showSlide(0);

    restartSlider();

    // Banner image load পরীক্ষা
    slides.forEach(function(slide, index) {

        slide.addEventListener("error", function() {

            console.error(
                "Banner image not found:",
                slide.getAttribute("src")
            );

        });

    });

} else {

    console.warn("No banner images found.");

}

window.nextSlide = nextSlide;
window.prevSlide = prevSlide;


/* =========================================
   7. PHOTO GALLERY SLIDER
========================================= */

let currentGallerySlide = 0;

const gallerySlides = document.querySelectorAll(
    ".gallery-slider .gallery-slide"
);

let galleryTimer = null;


/* SHOW GALLERY PHOTO */

function showGallerySlide(index) {

    if (gallerySlides.length === 0) return;

    gallerySlides.forEach(function(slide) {

        slide.classList.remove("active");

    });

    currentGallerySlide =
        (index + gallerySlides.length) % gallerySlides.length;

    gallerySlides[currentGallerySlide].classList.add("active");

}


/* AUTOMATIC GALLERY */

function startGallerySlider() {

    clearInterval(galleryTimer);

    if (gallerySlides.length > 1) {

        galleryTimer = setInterval(function() {

            showGallerySlide(currentGallerySlide + 1);

        }, 5000);

    }

}


/* NEXT GALLERY PHOTO */

function galleryNext() {

    if (gallerySlides.length <= 1) return;

    showGallerySlide(currentGallerySlide + 1);

    startGallerySlider();

}


/* PREVIOUS GALLERY PHOTO */

function galleryPrev() {

    if (gallerySlides.length <= 1) return;

    showGallerySlide(currentGallerySlide - 1);

    startGallerySlider();

}


/* START GALLERY */

if (gallerySlides.length > 0) {

    showGallerySlide(0);

    startGallerySlider();

}

window.galleryNext = galleryNext;
window.galleryPrev = galleryPrev;


/* =========================================
   8. END OF SHUBHO CSC JAVASCRIPT
========================================= */

/* FULL SCREEN GALLERY FUNCTIONS */

let fullscreenGalleryIndex = 0;

function openGalleryFullscreen(photo) {
    const photos = document.querySelectorAll(".gallery-slide");

    fullscreenGalleryIndex = Array.from(photos).indexOf(photo);

    document.getElementById("fullscreenGalleryImage").src = photo.src;

    document.getElementById("galleryFullscreen").classList.add("show");

    document.body.style.overflow = "hidden";
}

function closeGalleryFullscreen() {
    document.getElementById("galleryFullscreen").classList.remove("show");

    document.body.style.overflow = "";
}

function fullscreenGalleryShow(index) {
    const photos = document.querySelectorAll(".gallery-slide");

    fullscreenGalleryIndex =
        (index + photos.length) % photos.length;

    document.getElementById("fullscreenGalleryImage").src =
        photos[fullscreenGalleryIndex].src;
}

function fullscreenGalleryNext() {
    fullscreenGalleryShow(fullscreenGalleryIndex + 1);
}

function fullscreenGalleryPrev() {
    fullscreenGalleryShow(fullscreenGalleryIndex - 1);
}

document.addEventListener("keydown", function(event) {
    if (!document.getElementById("galleryFullscreen").classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") closeGalleryFullscreen();
    if (event.key === "ArrowRight") fullscreenGalleryNext();
    if (event.key === "ArrowLeft") fullscreenGalleryPrev();
});

/* =========================================
   9. SHUBHO CSC GEMINI AI CHATBOT
========================================= */

(function () {

    const toggle = document.getElementById("shubho-ai-toggle");
    const panel = document.getElementById("shubho-ai-panel");
    const closeBtn = document.getElementById("shubho-ai-close");
    const form = document.getElementById("shubho-ai-form");
    const input = document.getElementById("shubho-ai-input");
    const messages = document.getElementById("shubho-ai-messages");
    const sendBtn = document.getElementById("shubho-ai-send");

    if (!toggle || !panel || !closeBtn || !form || !input || !messages || !sendBtn) {
        console.warn("SHUBHO AI Chatbot HTML elements not found.");
        return;
    }

    // Chat Window Open
    toggle.addEventListener("click", function () {
        panel.classList.remove("shubho-ai-hidden");
        toggle.style.display = "none";
        input.focus();
    });

    // Chat Window Close
    closeBtn.addEventListener("click", function () {
        panel.classList.add("shubho-ai-hidden");
        toggle.style.display = "flex";
    });

    // Add Chat Message
    function addMessage(text, type) {
        const message = document.createElement("div");
        message.className = "shubho-ai-message " + type;
        message.textContent = text;
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
        return message;
    }

    // Send Message to Gemini Backend
    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        const userMessage = input.value.trim();

        if (!userMessage) return;

        addMessage(userMessage, "user");

        input.value = "";
        input.disabled = true;
        sendBtn.disabled = true;

        const loadingMessage = addMessage("উত্তর তৈরি হচ্ছে... অপেক্ষা করুন।", "bot");

        try {

            const response = await fetch("https://shubho-csc-app.onrender.com/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: userMessage
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "AI সার্ভারে সমস্যা হয়েছে।");
            }

            loadingMessage.textContent =
                data.reply || "দুঃখিত, কোনো উত্তর পাওয়া যায়নি।";

        } catch (error) {

            console.error("SHUBHO AI CHAT ERROR:", error);

            loadingMessage.classList.add("error");
            loadingMessage.textContent =
                "দুঃখিত! AI পরিষেবার সঙ্গে সংযোগ করা যাচ্ছে না। Backend Server চালু আছে কি না পরীক্ষা করুন।";

        } finally {

            input.disabled = false;
            sendBtn.disabled = false;
            input.focus();
            messages.scrollTop = messages.scrollHeight;

        }

    });

})();
