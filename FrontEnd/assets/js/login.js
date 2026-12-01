// assets/js/login.js
import { loginAPI } from "./api.js";

const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("error-message");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        try {
            const response = await loginAPI(email, password);

            if (!response.ok) {
                throw new Error("Erreur de connexion");
            }

            const data = await response.json();
            localStorage.setItem("token", data.token);
            window.location.href = "./index.html";
        } catch (error) {
            console.error("Erreur connexion:", error);
            errorMessage.style.display = "block";
        }
    });
}