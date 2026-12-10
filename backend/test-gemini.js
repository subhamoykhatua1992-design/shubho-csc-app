
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });

const { GoogleGenAI } = require("@google/genai");

async function testGemini() {
    try {
        if (!process.env.GEMINI_API_KEY) {
            throw new Error("GEMINI_API_KEY পাওয়া যায়নি।");
        }

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: "নমস্কার। বাংলায় উত্তর দিন: আপনি কি কাজ করছেন?"
        });

        console.log("\nSUCCESS: Gemini API Connected!");
        console.log("\nGemini Reply:");
        console.log(response.text);

    } catch (error) {
        console.log("\nGEMINI TEST FAILED");
        console.log("Error Message:", error.message);
        console.log("Status Code:", error.status || "Not available");
    }
}

testGemini();

