
import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const ADMIN_UID = "ofSYnOx15deFWKkvv5seNdMcNln1";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const loginButton = document.getElementById("loginButton");

// Login করার সময়
loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    message.style.color = "#c62828";
    message.textContent = "Login হচ্ছে...";
    loginButton.disabled = true;

    try {

        const result = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        if (result.user.uid !== ADMIN_UID) {

            await signOut(auth);

            throw new Error("আপনার এই Admin Panel ব্যবহারের অনুমতি নেই।");

        }

      window.location.href = "admin-dashboard.html";

    } catch (error) {

        message.style.color = "#c62828";
        message.textContent = error.message;

    } finally {

        loginButton.disabled = false;

    }

});

// আগে থেকেই Login করা থাকলে UID পরীক্ষা
onAuthStateChanged(auth, async function (user) {

    if (user && user.uid !== ADMIN_UID) {
        await signOut(auth);
    }

});
