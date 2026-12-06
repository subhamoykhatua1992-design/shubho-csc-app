
/* =====================================
   SHUBHO CSC - SERVICE DETAILS
   16 DIGITAL SERVICES
===================================== */

const serviceDetails = {

    lic: {
        icon: "🛡️",
        title: "LIC & Insurance",
        bengali: "এলআইসি ও বীমা পরিষেবা",
        description: `
        <p>আপনার ও পরিবারের আর্থিক সুরক্ষার জন্য বিভিন্ন বীমা সংক্রান্ত সহায়তা পাওয়া যাবে।</p>
        <ul>
            <li>LIC Policy Information</li>
            <li>নতুন LIC পলিসি সংক্রান্ত সহায়তা</li>
            <li>Premium Payment Assistance</li>
            <li>Life, Health ও Motor Insurance</li>
            <li>Policy Status ও Renewal সংক্রান্ত সহায়তা</li>
        </ul>`
    },

    printing: {
        icon: "🖨️",
        title: "Printing Services",
        bengali: "প্রিন্টিং ও ডিজিটাল পরিষেবা",
        description: `
        <p>আপনার প্রয়োজনীয় বিভিন্ন প্রিন্টিং ও ডকুমেন্ট পরিষেবা এখানে পাওয়া যাবে।</p>
        <ul>
            <li>Black & White Printing</li>
            <li>Colour Printing</li>
            <li>Document Scanning</li>
            <li>Photocopy ও Lamination</li>
            <li>PVC Card Printing</li>
        </ul>`
    },

    pan: {
        icon: "🪪",
        title: "PAN Card Services",
        bengali: "প্যান কার্ড পরিষেবা",
        description: `
        <p>PAN Card সংক্রান্ত বিভিন্ন অনলাইন কাজে সহায়তা করা হয়।</p>
        <ul>
            <li>New PAN Application</li>
            <li>PAN Correction</li>
            <li>PAN Card Download</li>
            <li>PAN Status Check</li>
            <li>e-PAN সংক্রান্ত সহায়তা</li>
        </ul>`
    },

    voter: {
        icon: "🗳️",
        title: "Voter Card Services",
        bengali: "ভোটার কার্ড পরিষেবা",
        description: `
        <p>ভোটার কার্ডের বিভিন্ন আবেদন ও সংশোধনের কাজে সহায়তা করা হয়।</p>
        <ul>
            <li>New Voter Registration</li>
            <li>Voter Card Correction</li>
            <li>Address Change</li>
            <li>Voter ID Download</li>
            <li>Application Status Check</li>
        </ul>`
    },

    aadhaar: {
        icon: "🆔",
        title: "Aadhaar Services",
        bengali: "আধার পরিষেবা",
        description: `
        <p>আধার সংক্রান্ত অনলাইন তথ্য ও আবেদন প্রক্রিয়ায় সহায়তা করা হয়।</p>
        <ul>
            <li>Aadhaar Download</li>
            <li>e-Aadhaar Print</li>
            <li>Aadhaar PVC Order Assistance</li>
            <li>Aadhaar Status Check</li>
            <li>অনুমোদিত কেন্দ্রের পরিষেবা সংক্রান্ত তথ্য</li>
        </ul>
        <p>আধার বায়োমেট্রিক বা অন্যান্য নিয়ন্ত্রিত কাজ শুধুমাত্র অনুমোদিত কেন্দ্রেই করা হয়।</p>`
    },

    banking: {
        icon: "🏦",
        title: "Banking & CSP",
        bengali: "ব্যাংকিং ও ডিজিটাল ব্যাংকিং",
        description: `
        <p>ব্যাংকিং ও ডিজিটাল লেনদেন সংক্রান্ত বিভিন্ন পরিষেবায় সহায়তা করা হয়।</p>
        <ul>
            <li>AEPS Services (যেখানে অনুমোদিত)</li>
            <li>Micro ATM Services</li>
            <li>Balance Enquiry</li>
            <li>Mini Statement</li>
            <li>অন্যান্য ব্যাংকিং সহায়তা</li>
        </ul>`
    },

    education: {
        icon: "🎓",
        title: "Digital Education",
        bengali: "ডিজিটাল শিক্ষা",
        description: `
        <p>শিক্ষার্থী ও সাধারণ মানুষের জন্য বিভিন্ন ডিজিটাল শিক্ষা সংক্রান্ত সহায়তা।</p>
        <ul>
            <li>Online Course Information</li>
            <li>Online Admission Assistance</li>
            <li>Exam Form Fill-up</li>
            <li>Online Learning Support</li>
            <li>Certificate Download Assistance</li>
        </ul>`
    },

    online: {
        icon: "💻",
        title: "Online Services",
        bengali: "অনলাইন পরিষেবা",
        description: `
        <p>বিভিন্ন সরকারি ও বেসরকারি অনলাইন আবেদন সংক্রান্ত সহায়তা।</p>
        <ul>
            <li>Online Form Fill-up</li>
            <li>Application Status Check</li>
            <li>Online Registration</li>
            <li>Appointment Booking</li>
            <li>Document Upload Assistance</li>
        </ul>`
    },

    ration: {
        icon: "🍚",
        title: "Ration Card Services",
        bengali: "রেশন কার্ড পরিষেবা",
        description: `
        <p>রেশন কার্ড সংক্রান্ত বিভিন্ন আবেদন ও সংশোধনের কাজে সহায়তা করা হয়।</p>
        <ul>
            <li>New Ration Card Application</li>
            <li>Ration Card Correction</li>
            <li>Family Member Addition</li>
            <li>Digital Ration Card Download</li>
            <li>Application Status Check</li>
        </ul>`
    },

    certificate: {
        icon: "📜",
        title: "Certificate Services",
        bengali: "বিভিন্ন সার্টিফিকেট পরিষেবা",
        description: `
        <p>বিভিন্ন সরকারি সার্টিফিকেটের আবেদন সংক্রান্ত সহায়তা।</p>
        <ul>
            <li>Income Certificate</li>
            <li>Caste Certificate</li>
            <li>Residential Certificate</li>
            <li>Other Government Certificates</li>
            <li>Application Status Check</li>
        </ul>`
    },

    land: {
        icon: "🏡",
        title: "Land Services",
        bengali: "জমি সংক্রান্ত পরিষেবা",
        description: `
        <p>জমির রেকর্ড ও ভূমি সংক্রান্ত অনলাইন তথ্য পেতে সহায়তা করা হয়।</p>
        <ul>
            <li>Land Record Search</li>
            <li>Khatiyan Information</li>
            <li>Plot Information</li>
            <li>Mutation Application Assistance</li>
            <li>Land Document Download Assistance</li>
        </ul>`
    },

    driving: {
        icon: "🚘",
        title: "Driving Licence Services",
        bengali: "ড্রাইভিং লাইসেন্স পরিষেবা",
        description: `
        <p>ড্রাইভিং লাইসেন্স সংক্রান্ত অনলাইন আবেদন ও অন্যান্য কাজে সহায়তা।</p>
        <ul>
            <li>Learning Licence Application</li>
            <li>Driving Licence Application</li>
            <li>Licence Renewal</li>
            <li>Duplicate Licence Assistance</li>
            <li>Application Status Check</li>
        </ul>`
    },

    udyam: {
        icon: "🏢",
        title: "Udyam Registration",
        bengali: "উদ্যম রেজিস্ট্রেশন",
        description: `
        <p>ক্ষুদ্র ও মাঝারি ব্যবসার Udyam Registration সংক্রান্ত সহায়তা।</p>
        <ul>
            <li>New Udyam Registration</li>
            <li>Udyam Certificate Download</li>
            <li>Registration Details Update</li>
            <li>MSME Information</li>
        </ul>`
    },

    gst: {
        icon: "🧾",
        title: "GST & ITR Services",
        bengali: "জিএসটি ও আয়কর পরিষেবা",
        description: `
        <p>GST ও Income Tax সংক্রান্ত বিভিন্ন কাজে সহায়তা।</p>
        <ul>
            <li>GST Registration Assistance</li>
            <li>GST Return Filing Assistance</li>
            <li>ITR Filing Assistance</li>
            <li>PAN ও Tax Information</li>
            <li>অন্যান্য কর সংক্রান্ত সহায়তা</li>
        </ul>`
    },

    travel: {
        icon: "✈️",
        title: "Travel Services",
        bengali: "ভ্রমণ ও টিকিট পরিষেবা",
        description: `
        <p>ভ্রমণ সংক্রান্ত বিভিন্ন বুকিং ও তথ্য পরিষেবায় সহায়তা।</p>
        <ul>
            <li>Train Ticket Booking Assistance</li>
            <li>Bus Ticket Booking</li>
            <li>Flight Ticket Booking Assistance</li>
            <li>Travel Information</li>
            <li>Booking Status Assistance</li>
        </ul>`
    },

    photo: {
        icon: "📸",
        title: "Photo & CV Services",
        bengali: "ছবি ও বায়োডাটা পরিষেবা",
        description: `
        <p>ব্যক্তিগত ও চাকরির প্রয়োজনে ছবি এবং ডকুমেন্ট তৈরি।</p>
        <ul>
            <li>Passport Size Photo</li>
            <li>Photo Editing</li>
            <li>Professional CV</li>
            <li>Resume Design</li>
            <li>Document Formatting</li>
        </ul>`
    }

};


/* GET SELECTED SERVICE */

const params = new URLSearchParams(window.location.search);
const selectedService = params.get("service");

const service = serviceDetails[selectedService];


/* DISPLAY SERVICE DETAILS */

if (service) {
const sliderHeading = document.getElementById("serviceSliderHeading");
const sliderSubheading = document.getElementById("serviceSliderSubheading");

if (sliderHeading && sliderSubheading) {

    const sliderTexts = {
        pan: [
            "Our PAN Card Services",
            "প্যান কার্ডের সকল পরিষেবা এক জায়গায়"
        ],
        lic: [
            "Our LIC & Insurance Services",
            "এলআইসি ও বীমার সকল পরিষেবা এক জায়গায়"
        ],
        printing: [
            "Our Printing Services",
            "প্রিন্টিংয়ের সকল পরিষেবা এক জায়গায়"
        ],
        aadhaar: [
        "Our Aadhaar Services",
        "আধার কার্ডের সকল পরিষেবা এক জায়গায়"
        ],
        banking: [
       "Our Banking & CSP Services",
       "ব্যাংকিং ও CSP-এর সকল পরিষেবা এক জায়গায়"
        ],
        education: [
       "Our Digital Education Services",
       "ডিজিটাল শিক্ষা ও অনলাইন পরিষেবা এক জায়গায়"
        ],
        voter: [
    "Our Voter Card Services",
    "ভোটার কার্ডের সকল পরিষেবা এক জায়গায়"
     ],
    online: [
    "Our Online Services",
    "সমস্ত অনলাইন পরিষেবা এক জায়গায়"
     ],
     ration: [
    "Our Ration Card Services",
    "রেশন কার্ডের সকল পরিষেবা এক জায়গায়"
],
certificate: [
    "Our Certificate Services",
    "বিভিন্ন সরকারি শংসাপত্রের পরিষেবা এক জায়গায়"
],
land: [
    "Our Land Services",
    "জমি ও ভূমি সংক্রান্ত সকল পরিষেবা এক জায়গায়"
],
driving: [
    "Our Driving Licence Services",
    "ড্রাইভিং লাইসেন্সের সকল পরিষেবা এক জায়গায়"
],
travel: [
    "Our Travel Services",
    "ভ্রমণ ও টিকিট বুকিংয়ের সকল পরিষেবা এক জায়গায়"
],
"photo": [
    "Our Photo & CV Services",
    "ছবি তৈরি, এডিটিং ও CV পরিষেবা এক জায়গায়"
],
"gst-itr": [
    "Our GST & ITR Services",
    "GST ও আয়কর সংক্রান্ত সকল পরিষেবা এক জায়গায়"
],
    };

    const heading = sliderTexts[selectedService];

    if (heading) {
        sliderHeading.textContent = heading[0];
        sliderSubheading.textContent = heading[1];
    }
}


    document.title = service.title + " | SHUBHO CSC";

    document.getElementById("serviceTitle").textContent =
        service.title;

    document.getElementById("serviceIcon").textContent =
        service.icon;

    document.getElementById("serviceBengali").textContent =
        service.bengali;

    document.getElementById("serviceDescription").innerHTML =
        service.description;

} else {

    document.getElementById("serviceTitle").textContent =
        "Service Not Found";

    document.getElementById("serviceBengali").textContent =
        "পরিষেবাটি পাওয়া যায়নি";

    document.getElementById("serviceDescription").textContent =
        "অনুগ্রহ করে Home Page থেকে সঠিক পরিষেবা নির্বাচন করুন।";
}


/* =====================================
   PAN CARD - 7 IMAGE SLIDES
===================================== */

const panSlides = [
    {
        image: "images/pan/pan1.jpg",
        title: "New PAN Card Application",
        description: "নতুন PAN Card-এর জন্য অনলাইনে আবেদন করার পরিষেবা।"
    },
    {
        image: "images/pan/pan2.jpg",
        title: "PAN Card Correction",
        description: "নাম, জন্মতারিখ, ঠিকানা ও অন্যান্য তথ্য সংশোধনের পরিষেবা।"
    },
    {
        image: "images/pan/pan3.jpg",
        title: "e-PAN Card Download",
        description: "আপনার e-PAN Card অনলাইনে ডাউনলোড করার পরিষেবা।"
    },
    {
        image: "images/pan/pan4.jpg",
        title: "PAN Card Status Check",
        description: "PAN Card আবেদনের বর্তমান অবস্থা জানুন।"
    },
    {
        image: "images/pan/pan5.jpg",
        title: "PAN Aadhaar Linking",
        description: "PAN Card-এর সঙ্গে Aadhaar Link সংক্রান্ত সহায়তা।"
    },
    {
        image: "images/pan/pan6.jpg",
        title: "PAN Reprint",
        description: "হারিয়ে যাওয়া বা নষ্ট হওয়া PAN Card পুনরায় পাওয়ার সহায়তা।"
    },
    {
        image: "images/pan/pan7.jpg",
        title: "PAN Application Assistance",
        description: "PAN Card আবেদন ও প্রয়োজনীয় তথ্য পূরণে সহায়তা।"
    }
];


/* =====================================
   LIC & INSURANCE - 7 IMAGE SLIDES
===================================== */

const licSlides = [
    {
        image: "images/Lic/lic-1.jpg",
        title: "LIC New Policy",
        description: "আপনার প্রয়োজন অনুযায়ী নতুন জীবনবীমা পলিসি সম্পর্কে তথ্য ও সহায়তা।"
    },
    {
        image: "images/Lic/lic-2.jpg",
        title: "LIC Premium Payment",
        description: "LIC পলিসির প্রিমিয়াম জমা দেওয়ার ক্ষেত্রে সহায়তা।"
    },
    {
        image: "images/Lic/lic-3.jpg",
        title: "LIC Policy Status",
        description: "আপনার LIC পলিসির বর্তমান অবস্থা জানার সহায়তা।"
    },
    {
        image: "images/Lic/lic-4.jpg",
        title: "Premium Receipt",
        description: "জমা দেওয়া প্রিমিয়ামের রসিদ সংক্রান্ত সহায়তা।"
    },
    {
        image: "images/Lic/lic-5.jpg",
        title: "Policy Renewal",
        description: "বন্ধ বা বকেয়া প্রিমিয়াম সংক্রান্ত তথ্য ও সহায়তা।"
    },
    {
        image: "images/Lic/lic-6.jpg",
        title: "Nominee & Claim Assistance",
        description: "নমিনি, মৃত্যু দাবি ও ক্লেম প্রক্রিয়া সম্পর্কে সহায়তা।"
    },
    {
        image: "images/Lic/lic-7.jpg",
        title: "Life & Motor Insurance",
        description: "জীবনবীমা ও মোটর ইন্স্যুরেন্স সংক্রান্ত তথ্য ও সহায়তা।"
    }
];

/* =====================================
   PRINTING SERVICES - 7 IMAGE SLIDES
===================================== */

const printingSlides = [
    {
        image: "images/printing/printing-1.jpg",
        title: "Black & White Printing",
        description: "যেকোনো প্রয়োজনীয় ডকুমেন্ট সাদা-কালো প্রিন্ট করার পরিষেবা।"
    },
    {
        image: "images/printing/printing-2.jpg",
        title: "Colour Printing",
        description: "উন্নত মানের রঙিন ডকুমেন্ট ও ছবি প্রিন্ট করার পরিষেবা।"
    },
    {
        image: "images/printing/printing-3.jpg",
        title: "Document Scanning",
        description: "কাগজের ডকুমেন্ট স্ক্যান করে ডিজিটাল কপি তৈরি।"
    },
    {
        image: "images/printing/printing-4.jpg",
        title: "Photocopy Services",
        description: "বিভিন্ন প্রয়োজনীয় কাগজপত্রের ফটোকপি পরিষেবা।"
    },
    {
        image: "images/printing/printing-5.jpg",
        title: "Lamination Services",
        description: "গুরুত্বপূর্ণ ডকুমেন্ট ও সার্টিফিকেট ল্যামিনেশন।"
    },
    {
        image: "images/printing/printing-6.jpg",
        title: "PVC Card Printing",
        description: "প্রয়োজনীয় PVC কার্ড প্রিন্টিং পরিষেবা।"
    },
    {
        image: "images/printing/printing-7.jpg",
        title: "Document Binding",
        description: "প্রয়োজনীয় ডকুমেন্ট ও প্রজেক্ট বাঁধাই পরিষেবা।"
    }
];
/* =====================================
   AADHAAR CARD - 7 IMAGE SLIDES
===================================== */

const aadhaarSlides = [
    {
        image: "images/aadhaar/aadhaar(1).jpg",
        title: "New Aadhaar Enrolment",
        description: "নতুন আধার কার্ডের জন্য আবেদন।"
    },
    {
        image: "images/aadhaar/aadhaar(2).jpg",
        title: "Aadhaar Correction",
        description: "আধার কার্ডের নাম ও অন্যান্য তথ্য সংশোধন।"
    },
    {
        image: "images/aadhaar/aadhaar(3).jpg",
        title: "Aadhaar Address Update",
        description: "আধার কার্ডের ঠিকানা আপডেট।"
    },
    {
        image: "images/aadhaar/aadhaar(4).jpg",
        title: "Aadhaar Download",
        description: "ডিজিটাল আধার কার্ড ডাউনলোড।"
    },
    {
        image: "images/aadhaar/aadhaar(5).jpg",
        title: "Aadhaar PVC Card",
        description: "আধার PVC কার্ড অর্ডার সংক্রান্ত সহায়তা।"
    },
    {
        image: "images/aadhaar/aadhaar(6).jpg",
        title: "Aadhaar Status Check",
        description: "আধার আবেদন ও আপডেটের স্ট্যাটাস পরীক্ষা।"
    },
    {
        image: "images/aadhaar/aadhaar(7).jpg",
        title: "Aadhaar Services",
        description: "আধার সংক্রান্ত অন্যান্য পরিষেবায় সহায়তা।"
    }
];
/* =====================================
   BANKING CSP - 7 IMAGE SLIDES
===================================== */

const bankingSlides = [
    {
        image: "images/banking/banking(1).jpg",
        title: "Banking CSP Services",
        description: "গ্রাহকদের জন্য ব্যাংকিং CSP পরিষেবা।"
    },
    {
        image: "images/banking/banking(2).jpg",
        title: "Cash Withdrawal",
        description: "আধার ও AEPS-এর মাধ্যমে নগদ টাকা তোলার পরিষেবা।"
    },
    {
        image: "images/banking/banking(3).jpg",
        title: "Cash Deposit",
        description: "ব্যাংকিং পরিষেবার মাধ্যমে নগদ জমা সংক্রান্ত সহায়তা।"
    },
    {
        image: "images/banking/banking(4).jpg",
        title: "Balance Enquiry",
        description: "ব্যাংক অ্যাকাউন্টের ব্যালেন্স জানার পরিষেবা।"
    },
    {
        image: "images/banking/banking(5).jpg",
        title: "Mini Statement",
        description: "ব্যাংক অ্যাকাউন্টের সাম্প্রতিক লেনদেনের বিবরণ।"
    },
    {
        image: "images/banking/banking(6).jpg",
        title: "Money Transfer",
        description: "অনুমোদিত ব্যবস্থার মাধ্যমে টাকা পাঠানোর পরিষেবা।"
    },
    {
        image: "images/banking/banking(7).jpg",
        title: "Micro ATM Services",
        description: "Micro ATM-এর মাধ্যমে ব্যাংকিং পরিষেবা।"
    }
];
/* =====================================
   DIGITAL EDUCATION - 7 IMAGE SLIDES
===================================== */

const educationSlides = [
    {
        image: "images/education/education(1).jpg",
        title: "Online Education Services",
        description: "বিভিন্ন অনলাইন শিক্ষা পরিষেবা ও আবেদন সহায়তা।"
    },
    {
        image: "images/education/education(2).jpg",
        title: "Online Exam Registration",
        description: "বিভিন্ন পরীক্ষার অনলাইন রেজিস্ট্রেশন।"
    },
    {
        image: "images/education/education(3).jpg",
        title: "Scholarship Application",
        description: "ছাত্রছাত্রীদের স্কলারশিপের আবেদন ও সহায়তা।"
    },
    {
        image: "images/education/education(4).jpg",
        title: "Admission Form Fill-up",
        description: "স্কুল, কলেজ ও অন্যান্য শিক্ষাপ্রতিষ্ঠানে ভর্তির আবেদন।"
    },
    {
        image: "images/education/education(5).jpg",
        title: "Online Course Registration",
        description: "বিভিন্ন অনলাইন কোর্সে রেজিস্ট্রেশন।"
    },
    {
        image: "images/education/education(6).jpg",
        title: "Result & Certificate Download",
        description: "পরীক্ষার ফলাফল ও সার্টিফিকেট ডাউনলোডে সহায়তা।"
    },
    {
        image: "images/education/education(7).jpg",
        title: "Digital Learning Assistance",
        description: "ডিজিটাল শিক্ষা ও অনলাইন লার্নিং পরিষেবা।"
    }
];
/* =====================================
   VOTER CARD - 7 IMAGE SLIDES
===================================== */

const voterSlides = [
    {
        image: "images/voter/voter(1).jpg",
        title: "New Voter Registration",
        description: "নতুন ভোটার কার্ডের জন্য অনলাইনে আবেদন।"
    },
    {
        image: "images/voter/voter(2).jpg",
        title: "Voter ID Correction",
        description: "ভোটার কার্ডের নাম, জন্মতারিখ ও অন্যান্য তথ্য সংশোধন।"
    },
    {
        image: "images/voter/voter(3).jpg",
        title: "Voter Address Change",
        description: "ভোটার কার্ডের ঠিকানা পরিবর্তন।"
    },
    {
        image: "images/voter/voter(4).jpg",
        title: "Voter ID Download",
        description: "ডিজিটাল ভোটার কার্ড ডাউনলোড।"
    },
    {
        image: "images/voter/voter(5).jpg",
        title: "Voter Application Status",
        description: "ভোটার কার্ড আবেদনের বর্তমান অবস্থা পরীক্ষা।"
    },
    {
        image: "images/voter/voter(6).jpg",
        title: "EPIC Number Search",
        description: "EPIC নম্বর দিয়ে ভোটার তথ্য অনুসন্ধান।"
    },
    {
        image: "images/voter/voter(7).jpg",
        title: "Voter List Information",
        description: "ভোটার তালিকা ও ভোটার সংক্রান্ত তথ্য।"
    }
];
/* =====================================
   ONLINE SERVICES - 7 IMAGE SLIDES
===================================== */

const onlineSlides = [
    {
        image: "images/online/online(1).jpg",
        title: "Online Form Fill-up",
        description: "বিভিন্ন সরকারি ও বেসরকারি অনলাইন ফর্ম পূরণ।"
    },
    {
        image: "images/online/online(2).jpg",
        title: "Government Certificate",
        description: "বিভিন্ন সরকারি সার্টিফিকেটের অনলাইন আবেদন।"
    },
    {
        image: "images/online/online(3).jpg",
        title: "Land Record Services",
        description: "জমির রেকর্ড ও খতিয়ান সংক্রান্ত অনলাইন পরিষেবা।"
    },
    {
        image: "images/online/online(4).jpg",
        title: "Ration Card Services",
        description: "রেশন কার্ডের আবেদন ও সংশোধন সংক্রান্ত সহায়তা।"
    },
    {
        image: "images/online/online(5).jpg",
        title: "Application Status Check",
        description: "বিভিন্ন অনলাইন আবেদনের বর্তমান অবস্থা পরীক্ষা।"
    },
    {
        image: "images/online/online(6).jpg",
        title: "Bill Payment & Recharge",
        description: "অনলাইন বিল পেমেন্ট ও মোবাইল রিচার্জ পরিষেবা।"
    },
    {
        image: "images/online/online(7).jpg",
        title: "Online Booking & Registration",
        description: "বিভিন্ন অনলাইন বুকিং ও রেজিস্ট্রেশন পরিষেবা।"
    }
];
/* =====================================
   RATION CARD - 7 IMAGE SLIDES
===================================== */

const rationSlides = [
    {
        image: "images/ration/ration(1).jpg",
        title: "New Ration Card Application",
        description: "নতুন রেশন কার্ডের জন্য অনলাইন আবেদন।"
    },
    {
        image: "images/ration/ration(2).jpg",
        title: "Ration Card Correction",
        description: "রেশন কার্ডের নাম ও অন্যান্য তথ্য সংশোধন।"
    },
    {
        image: "images/ration/ration(3).jpg",
        title: "Add Family Member",
        description: "রেশন কার্ডে নতুন পরিবারের সদস্যের নাম সংযোজন।"
    },
    {
        image: "images/ration/ration(4).jpg",
        title: "Delete Family Member",
        description: "রেশন কার্ড থেকে সদস্যের নাম বাদ দেওয়ার আবেদন।"
    },
    {
        image: "images/ration/ration(5).jpg",
        title: "Ration Card Download",
        description: "ডিজিটাল রেশন কার্ড ডাউনলোড।"
    },
    {
        image: "images/ration/ration(6).jpg",
        title: "Ration Card Status Check",
        description: "রেশন কার্ডের আবেদনের বর্তমান অবস্থা পরীক্ষা।"
    },
    {
        image: "images/ration/ration(7).jpg",
        title: "Digital Ration Services",
        description: "রেশন কার্ড সংক্রান্ত অন্যান্য অনলাইন পরিষেবা।"
    }
];
/* =====================================
   CERTIFICATE SERVICES - 7 IMAGE SLIDES
===================================== */

const certificateSlides = [
    {
        image: "images/certificate/certificate(1).jpg",
        title: "Birth Certificate",
        description: "জন্ম শংসাপত্রের অনলাইন আবেদন ও সংশোধনে সহায়তা।"
    },
    {
        image: "images/certificate/certificate(2).jpg",
        title: "Death Certificate",
        description: "মৃত্যু শংসাপত্রের আবেদন ও প্রয়োজনীয় সহায়তা।"
    },
    {
        image: "images/certificate/certificate(3).jpg",
        title: "Income Certificate",
        description: "আয়ের শংসাপত্রের অনলাইন আবেদন।"
    },
    {
        image: "images/certificate/certificate(4).jpg",
        title: "Caste Certificate",
        description: "জাতিগত শংসাপত্রের আবেদন ও স্ট্যাটাস পরীক্ষা।"
    },
    {
        image: "images/certificate/certificate(5).jpg",
        title: "Domicile Certificate",
        description: "বাসস্থান সংক্রান্ত শংসাপত্রের আবেদন।"
    },
    {
        image: "images/certificate/certificate(6).jpg",
        title: "Residential Certificate",
        description: "বাসিন্দা শংসাপত্রের আবেদন ও সহায়তা।"
    },
    {
        image: "images/certificate/certificate(7).jpg",
        title: "Other Government Certificates",
        description: "বিভিন্ন সরকারি শংসাপত্রের অনলাইন আবেদন ও সহায়তা।"
    }
];
/* =====================================
   LAND SERVICES - 7 IMAGE SLIDES
===================================== */

const landSlides = [
    {
        image: "images/land/land(1).jpg",
        title: "Land Record Search",
        description: "জমির রেকর্ড ও খতিয়ান সংক্রান্ত তথ্য অনুসন্ধান।"
    },
    {
        image: "images/land/land(2).jpg",
        title: "Banglarbhumi Services",
        description: "বাংলারভূমি পোর্টালের বিভিন্ন অনলাইন পরিষেবা।"
    },
    {
        image: "images/land/land(3).jpg",
        title: "Khatian & Plot Information",
        description: "খতিয়ান নম্বর ও দাগ নম্বর দিয়ে জমির তথ্য অনুসন্ধান।"
    },
    {
        image: "images/land/land(4).jpg",
        title: "ROR Download",
        description: "Record of Rights বা পর্চা ডাউনলোডে সহায়তা।"
    },
    {
        image: "images/land/land(5).jpg",
        title: "Mutation Application",
        description: "জমির নামজারি আবেদনে অনলাইন সহায়তা।"
    },
    {
        image: "images/land/land(6).jpg",
        title: "Land Map & Plot Details",
        description: "মৌজা ম্যাপ ও প্লট সংক্রান্ত তথ্য অনুসন্ধান।"
    },
    {
        image: "images/land/land(7).jpg",
        title: "Land Application Status",
        description: "জমি সংক্রান্ত আবেদনের বর্তমান অবস্থা পরীক্ষা।"
    }
];
/* =====================================
   DRIVING LICENCE - 7 IMAGE SLIDES
===================================== */

const drivingSlides = [
    {
        image: "images/driving/driving(1).jpg",
        title: "Learning Licence Application",
        description: "লার্নার ড্রাইভিং লাইসেন্সের অনলাইন আবেদন।"
    },
    {
        image: "images/driving/driving(2).jpg",
        title: "Driving Licence Application",
        description: "নতুন ড্রাইভিং লাইসেন্সের আবেদন সংক্রান্ত সহায়তা।"
    },
    {
        image: "images/driving/driving(3).jpg",
        title: "Driving Licence Renewal",
        description: "ড্রাইভিং লাইসেন্স নবীকরণের আবেদন।"
    },
    {
        image: "images/driving/driving(4).jpg",
        title: "Driving Licence Correction",
        description: "লাইসেন্সের তথ্য সংশোধনের আবেদন।"
    },
    {
        image: "images/driving/driving(5).jpg",
        title: "Duplicate Driving Licence",
        description: "হারানো বা নষ্ট লাইসেন্সের ডুপ্লিকেটের আবেদন।"
    },
    {
        image: "images/driving/driving(6).jpg",
        title: "Driving Test Slot Booking",
        description: "ড্রাইভিং পরীক্ষার স্লট বুকিংয়ে সহায়তা।"
    },
    {
        image: "images/driving/driving(7).jpg",
        title: "Driving Licence Status",
        description: "ড্রাইভিং লাইসেন্স আবেদনের স্ট্যাটাস পরীক্ষা।"
    }
];
/* =====================================
   UDYAM REGISTRATION - 7 IMAGE SLIDES
===================================== */

const udyamSlides = [
    {
        image: "images/udyam/udyam(1).jpg",
        title: "New Udyam Registration",
        description: "নতুন MSME Udyam Registration-এর অনলাইন আবেদন।"
    },
    {
        image: "images/udyam/udyam(2).jpg",
        title: "Udyam Certificate Download",
        description: "Udyam Registration Certificate ডাউনলোডে সহায়তা।"
    },
    {
        image: "images/udyam/udyam(3).jpg",
        title: "Udyam Registration Update",
        description: "Udyam Registration-এর তথ্য আপডেট।"
    },
    {
        image: "images/udyam/udyam(4).jpg",
        title: "Udyam Aadhaar Assistance",
        description: "Udyam সংক্রান্ত তথ্য ও রেজিস্ট্রেশনে সহায়তা।"
    },
    {
        image: "images/udyam/udyam(5).jpg",
        title: "MSME Registration Support",
        description: "ক্ষুদ্র, ছোট ও মাঝারি ব্যবসার রেজিস্ট্রেশন সহায়তা।"
    },
    {
        image: "images/udyam/udyam(6).jpg",
        title: "Udyam Application Status",
        description: "Udyam আবেদনের বর্তমান অবস্থা পরীক্ষা।"
    },
    {
        image: "images/udyam/udyam(7).jpg",
        title: "MSME Business Guidance",
        description: "ব্যবসার MSME সংক্রান্ত অনলাইন পরিষেবা ও নির্দেশনা।"
    }
];
/* =====================================
   TRAVEL SERVICES - 7 IMAGE SLIDES
===================================== */

const travelSlides = [
    {
        image: "images/travel/travel(1).jpg",
        title: "Train Ticket Booking",
        description: "অনুমোদিত ব্যবস্থার মাধ্যমে ট্রেনের টিকিট বুকিংয়ে সহায়তা।"
    },
    {
        image: "images/travel/travel(2).jpg",
        title: "Bus Ticket Booking",
        description: "বিভিন্ন রুটের বাস টিকিট বুকিং পরিষেবা।"
    },
    {
        image: "images/travel/travel(3).jpg",
        title: "Flight Ticket Booking",
        description: "দেশীয় ও আন্তর্জাতিক বিমান টিকিট বুকিংয়ে সহায়তা।"
    },
    {
        image: "images/travel/travel(4).jpg",
        title: "Hotel Booking",
        description: "ভ্রমণের জন্য হোটেল ও থাকার জায়গা বুকিং।"
    },
    {
        image: "images/travel/travel(5).jpg",
        title: "Tour Package",
        description: "বিভিন্ন পর্যটন স্থানের ট্যুর প্যাকেজ সংক্রান্ত সহায়তা।"
    },
    {
        image: "images/travel/travel(6).jpg",
        title: "Travel Insurance",
        description: "ভ্রমণ বিমা সংক্রান্ত তথ্য ও আবেদন সহায়তা।"
    },
    {
        image: "images/travel/travel(7).jpg",
        title: "Travel Planning Assistance",
        description: "ভ্রমণ পরিকল্পনা ও প্রয়োজনীয় বুকিং পরিষেবায় সহায়তা।"
    }
];

/* =====================================
   PHOTO & CV - 7 IMAGE SLIDES
===================================== */

const photoCvSlides = [
    {
        image: "images/photo/photo(1).jpg",
        title: "Passport Size Photo",
        description: "পাসপোর্ট সাইজ ছবি তৈরি ও প্রিন্ট করার পরিষেবা।"
    },
    {
        image: "images/photo/photo(2).jpg",
        title: "Photo Editing",
        description: "ছবি এডিটিং ও প্রয়োজনীয় মাপ অনুযায়ী তৈরি।"
    },
    {
        image: "images/photo/photo(3).jpg",
        title: "Background Change",
        description: "ছবির ব্যাকগ্রাউন্ড পরিবর্তন করার পরিষেবা।"
    },
    {
        image: "images/photo/photo(4).jpg",
        title: "Online Photo Upload",
        description: "অনলাইন ফর্মের জন্য ছবি তৈরি ও আপলোডে সহায়তা।"
    },
    {
        image: "images/photo/photo(5).jpg",
        title: "Professional CV",
        description: "চাকরির জন্য সুন্দর ও প্রফেশনাল CV তৈরি।"
    },
    {
        image: "images/photo/photo(6).jpg",
        title: "Resume Making",
        description: "নতুন Resume তৈরি ও পুরনো Resume সংশোধন।"
    },
    {
        image: "images/photo/photo(7).jpg",
        title: "Document & Photo Print",
        description: "ছবি ও প্রয়োজনীয় ডকুমেন্ট প্রিন্ট করার পরিষেবা।"
    }
];


/* =====================================
   GST & ITR SERVICES - 7 IMAGE SLIDES
===================================== */

const gstItrSlides = [
    {
        image: "images/gst-itr/gst-itr(1).jpg",
        title: "New GST Registration",
        description: "নতুন GST Registration-এর আবেদন করতে সহায়তা।"
    },
    {
        image: "images/gst-itr/gst-itr(2).jpg",
        title: "GST Return Filing",
        description: "প্রযোজ্য GST Return জমা দেওয়ার পরিষেবা।"
    },
    {
        image: "images/gst-itr/gst-itr(3).jpg",
        title: "GST Registration Amendment",
        description: "GST Registration-এর তথ্য সংশোধন ও আপডেটে সহায়তা।"
    },
    {
        image: "images/gst-itr/gst-itr(4).jpg",
        title: "GST Certificate Download",
        description: "GST Registration Certificate ডাউনলোডে সহায়তা।"
    },
    {
        image: "images/gst-itr/gst-itr(5).jpg",
        title: "Income Tax Return Filing",
        description: "প্রযোজ্য Income Tax Return জমা দেওয়ার পরিষেবা।"
    },
    {
        image: "images/gst-itr/gst-itr(6).jpg",
        title: "ITR Status & Acknowledgement",
        description: "ITR-এর অবস্থা পরীক্ষা ও Acknowledgement ডাউনলোড।"
    },
    {
        image: "images/gst-itr/gst-itr(7).jpg",
        title: "GST & Tax Documentation",
        description: "GST ও আয়কর সংক্রান্ত প্রয়োজনীয় নথিপত্র প্রস্তুতিতে সহায়তা।"
    }
];

/* =====================================
   COMMON SERVICE SLIDER
===================================== */

let currentServiceSlide = 0;
let serviceSlideTimer;

const serviceSlider = document.getElementById("serviceSlider");


const selectedSlides =
    selectedService === "pan" ? panSlides :
    selectedService === "lic" ? licSlides :
    selectedService === "printing" ? printingSlides :
    selectedService === "aadhaar" ? aadhaarSlides :
    selectedService === "banking" ? bankingSlides :
    selectedService === "education" ? educationSlides :
    selectedService === "voter" ? voterSlides :
    selectedService === "online" ? onlineSlides :
    selectedService === "ration" ? rationSlides :
    selectedService === "certificate" ? certificateSlides :
    selectedService === "land" ? landSlides :
    selectedService === "driving" ? drivingSlides :
    selectedService === "udyam" ? udyamSlides :
    selectedService === "travel" ? travelSlides :
    selectedService === "photo" ? photoCvSlides :
    selectedService === "gst-itr" ? gstItrSlides :
    null;



function showServiceSlide(index) {

    if (!serviceSlider || !selectedSlides) return;

    const slide = selectedSlides[index];

    document.getElementById("serviceSlideImage").src = slide.image;
    document.getElementById("serviceSlideTitle").textContent = slide.title;
    document.getElementById("serviceSlideDescription").textContent = slide.description;

    const dots = document.getElementById("serviceSlideDots");

    dots.innerHTML = "";

    selectedSlides.forEach((item, i) => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = i === index ? "active" : "";
        dot.setAttribute("aria-label", "Slide " + (i + 1));

        dot.addEventListener("click", function () {

            currentServiceSlide = i;
            showServiceSlide(currentServiceSlide);
            restartServiceSlideTimer();

        });

        dots.appendChild(dot);
    });
}
/* =====================================
   SLIDER NEXT / PREVIOUS
===================================== */

window.changeServiceSlide = function (direction) {

    if (!selectedSlides) return;

    currentServiceSlide =
        (currentServiceSlide + direction + selectedSlides.length)
        % selectedSlides.length;

    showServiceSlide(currentServiceSlide);

    restartServiceSlideTimer();
};


/* =====================================
   AUTO SLIDER
===================================== */

function restartServiceSlideTimer() {

    clearInterval(serviceSlideTimer);

    serviceSlideTimer = setInterval(function () {

        currentServiceSlide =
            (currentServiceSlide + 1) % selectedSlides.length;

        showServiceSlide(currentServiceSlide);

    }, 5000);
}


/* =====================================
   START SERVICE SLIDER
===================================== */

if (selectedSlides && serviceSlider) {

    serviceSlider.style.display = "block";

    showServiceSlide(currentServiceSlide);

    restartServiceSlideTimer();

} else if (serviceSlider) {

    serviceSlider.style.display = "none";

}

/* NEXT & PREVIOUS */

window.changeServiceSlide = function (direction) {

    if (!selectedSlides) return;

    currentServiceSlide =
        (currentServiceSlide + direction + selectedSlides.length)
        % selectedSlides.length;

    showServiceSlide(currentServiceSlide);

    restartServiceSlideTimer();
};


/* AUTO SLIDE */

function restartServiceSlideTimer() {

    clearInterval(serviceSlideTimer);

    serviceSlideTimer = setInterval(function () {

        currentServiceSlide =
            (currentServiceSlide + 1) % selectedSlides.length;

        showServiceSlide(currentServiceSlide);

    }, 5000);
}


/* SHOW SELECTED SERVICE SLIDER */

if (selectedSlides && serviceSlider) {

    serviceSlider.style.display = "block";

    showServiceSlide(currentServiceSlide);

    restartServiceSlideTimer();

} else if (serviceSlider) {

    serviceSlider.style.display = "none";
}
