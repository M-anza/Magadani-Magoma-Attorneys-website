const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = new FormData(contactForm);

    const data = {
        fullName: formData.get("fullName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        service: formData.get("service"),
        message: formData.get("message")
    };

    try {
        const response = await fetch("http://localhost:3000/send-email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            formMessage.textContent = "Email sent successfully!";
            formMessage.style.color = "green";

            contactForm.reset();
        } else {
            formMessage.textContent =
                result.message || "Failed to send email.";
            formMessage.style.color = "red";
        }

    } catch (error) {
        console.error("Error:", error);

        formMessage.textContent =
            "Unable to send email. Please try again later.";
        formMessage.style.color = "red";
    }
});