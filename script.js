function startListening() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = function (event) {
        const userText = event.results[0][0].transcript;

        document.getElementById("userText").innerText = "You: " + userText;

        sendToAI(userText);
    };
}



async function sendToAI(userText) {

    let aiReply = "";
    let image = "";
    let price = "";

    let text = userText.toLowerCase();

    // 💎 Diamond logic
    if (text.includes("diamond")) {
        aiReply = "Great choice! Diamond rings are perfect for special occasions. Starting from 30,000. What is your budget?";
        image = "https://images.unsplash.com/photo-1605100804763-247f67b3557e";
        price = "Price: ₹30,000";
    }

    // 🟡 Gold logic
    else if (text.includes("gold")) {
        aiReply = "We have beautiful gold necklaces and bangles. Starting from 50,000. Do you want necklace or bangles?";
        image = "https://images.unsplash.com/photo-1611652022419-a9419f74343d";
        price = "Price: ₹50,000";
    }

    // 💰 Budget logic
    else if (text.includes("50000")) {
        aiReply = "Here are some great options under 50,000.";
        image = "https://i.imgur.com/2nCt3Sb.jpg";
        price = "Price: ₹45,000";
    }

    // 👋 Default
    else {
        aiReply = "Welcome to our jewelry store! Please tell me what you are looking for.";
        image = "";
        price = "";
    }

    // Show text
    document.getElementById("aiText").innerText = "Assistant: " + aiReply;

    // Show image
    document.getElementById("productImage").src = image;

    // Show price
    document.getElementById("price").innerText = price;

    // Speak
    speak(aiReply);
}


function speak(text) {
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;

    window.speechSynthesis.speak(speech);
}