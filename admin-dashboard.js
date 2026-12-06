
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const ADMIN_UID = "ofSYnOx15deFWKkvv5seNdMcNln1";

const newsForm = document.getElementById("newsForm");
const newsList = document.getElementById("newsList");
const statusMessage = document.getElementById("statusMessage");

const newsId = document.getElementById("newsId");
const newsTitle = document.getElementById("newsTitle");
const newsCategory = document.getElementById("newsCategory");
const newsImage = document.getElementById("newsImage");
const newsPDF = document.getElementById("newsPDF");
const newsLink = document.getElementById("newsLink");
const newsVideo = document.getElementById("newsVideo");
const newsExtraLinks = document.getElementById("newsExtraLinks");
const newsSummary = document.getElementById("newsSummary");
const newsContent = document.getElementById("newsContent");
const newsPublished = document.getElementById("newsPublished");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formHeading = document.getElementById("formHeading");

let adminReady = false;

// Admin যাচাই
onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "admin.html";
        return;
    }

    if (user.uid !== ADMIN_UID) {
        await signOut(auth);
        window.location.href = "admin.html";
        return;
    }

    adminReady = true;
    loadNews();

});

// Logout
document.getElementById("logoutBtn").addEventListener("click", async () => {

    await signOut(auth);
    window.location.href = "admin.html";

});

// সব News দেখানো
async function loadNews() {

    newsList.textContent = "News Loading হচ্ছে...";

    try {

        const snapshot = await getDocs(collection(db, "news"));

        newsList.innerHTML = "";

        if (snapshot.empty) {
            newsList.textContent = "এখনও কোনো News যোগ করা হয়নি।";
            return;
        }

        const allNews = snapshot.docs.map(item => ({
            id: item.id,
            ...item.data()
        }));

        allNews.sort((a, b) => {
            const dateA = a.createdAt?.toMillis?.() || 0;
            const dateB = b.createdAt?.toMillis?.() || 0;
            return dateB - dateA;
        });

        allNews.forEach(news => {

            const item = document.createElement("div");
            item.className = "news-item";

            const details = document.createElement("div");

            const title = document.createElement("h4");
            title.textContent = news.title || "শিরোনাম নেই";

            const info = document.createElement("p");
            info.textContent =
                (news.category || "Other") +
                " | " +
                (news.published ? "Published" : "Draft");

            details.append(title, info);

            const actions = document.createElement("div");
            actions.className = "news-actions";

            const editButton = document.createElement("button");
            editButton.className = "edit-btn";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editNews(news));

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => removeNews(news.id));

            actions.append(editButton, deleteButton);
            item.append(details, actions);

            newsList.appendChild(item);

        });

    } catch (error) {

        newsList.textContent = "News Load হয়নি: " + error.message;

    }

}

// নতুন News Save অথবা পুরোনো News Update
newsForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (!adminReady) {
        statusMessage.textContent = "Admin যাচাই হচ্ছে। একটু অপেক্ষা করুন।";
        return;
    }

    const data = {
        title: newsTitle.value.trim(),
        category: newsCategory.value,
        image: newsImage.value.trim(),
        pdf: newsPDF.value.trim(),
link: newsLink.value.trim(),
video: newsVideo.value.trim(),
extraLinks: newsExtraLinks.value.trim(),
        summary: newsSummary.value.trim(),
        content: newsContent.value.trim(),
        published: newsPublished.checked,
        updatedAt: serverTimestamp()
    };

    if (!data.title || !data.content) {
        statusMessage.textContent = "Heading ও সম্পূর্ণ News লিখুন।";
        return;
    }

    saveBtn.disabled = true;
    statusMessage.textContent = "Save হচ্ছে...";

    try {

        if (newsId.value) {

            await updateDoc(doc(db, "news", newsId.value), data);

            statusMessage.textContent = "News সফলভাবে Update হয়েছে।";

        } else {

            data.createdAt = serverTimestamp();

            await addDoc(collection(db, "news"), data);

            statusMessage.textContent = "নতুন News সফলভাবে Save হয়েছে।";

        }

        resetForm();
        await loadNews();

    } catch (error) {

        statusMessage.textContent = "সমস্যা হয়েছে: " + error.message;

    } finally {

        saveBtn.disabled = false;

    }

});

// Edit News
function editNews(news) {

    newsId.value = news.id;
    newsTitle.value = news.title || "";
    newsCategory.value = news.category || "Other";
    newsImage.value = news.image || "";
    newsPDF.value = news.pdf || "";
newsLink.value = news.link || "";
newsVideo.value = news.video || "";
newsExtraLinks.value = news.extraLinks || "";
    newsSummary.value = news.summary || "";
    newsContent.value = news.content || "";
    newsPublished.checked = news.published === true;

    formHeading.textContent = "News Edit করুন";
    saveBtn.textContent = "Update News";
    cancelBtn.style.display = "inline-block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Delete News
async function removeNews(id) {

    if (!adminReady) return;

    const confirmDelete = confirm("আপনি কি এই News Delete করতে চান?");

    if (!confirmDelete) return;

    try {

        await deleteDoc(doc(db, "news", id));

        statusMessage.textContent = "News Delete হয়েছে।";

        await loadNews();

    } catch (error) {

        statusMessage.textContent = "Delete করা যায়নি: " + error.message;

    }

}

// Form পরিষ্কার করা
function resetForm() {

    newsForm.reset();
    newsId.value = "";

    formHeading.textContent = "নতুন News যোগ করুন";
    saveBtn.textContent = "News Save করুন";
    cancelBtn.style.display = "none";

}

// Cancel Edit
cancelBtn.addEventListener("click", resetForm);
