function sayHello() {
    document.getElementById("message").textContent =
        "أهلاً بيك! 👋 دي أول جملة غيّرتها باستخدام JavaScript.";
}

function welcomeUser() {
    const name = document.getElementById("nameInput").value;

    if (name === "") {
        document.getElementById("welcomeMessage").textContent =
            "اكتب اسمك الأول 😊";
        return;
    }

    document.getElementById("welcomeMessage").textContent =
        "أهلاً يا " + name + " 👋 نورت موقعي!";
}

function clearData() {
    document.getElementById("nameInput").value = "";
    document.getElementById("welcomeMessage").textContent = "";
    document.getElementById("emailInput").value = "";
    document.getElementById("contactMessage").value = "";
    document.getElementById("sendResult").textContent = "";
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

function sendMessage() {
    const email = document.getElementById("emailInput").value;
    const message = document.getElementById("contactMessage").value;

    if (email === "" || message === "") {
        document.getElementById("sendResult").textContent =
            "من فضلك اكتب البريد والرسالة أولًا.";
        return;
    }

    document.getElementById("sendResult").textContent =
        "تم تجهيز رسالتك بنجاح! 📩";
}