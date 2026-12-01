// assets/js/api.js
const API_URL = "http://localhost:5678/api";

// Récupère tous les projets depuis l'API
export async function fetchWorks() {
    try {
        const response = await fetch(`${API_URL}/works`);
        return await response.json();
    } catch (error) {
        console.error("Erreur fetch works:", error);
        return [];
    }
}

// Récupère toutes les catégories depuis l'API
export async function fetchCategories() {
    try {
        const response = await fetch(`${API_URL}/categories`);
        return await response.json();
    } catch (error) {
        console.error("Erreur fetch categories:", error);
        return [];
    }
}

// Supprime un projet par son id avec le token
export async function deleteWorkAPI(id, token) {
    const response = await fetch(`${API_URL}/works/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
    });
    return response.ok;
}

// Ajoute un nouveau projet avec FormData et token
export async function addWorkAPI(formData, token) {
    const response = await fetch(`${API_URL}/works`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` },
        body: formData
    });
    return response.ok ? await response.json() : null; // renvoie le projet créé si ok, sinon null
}

// Connexion de l'utilisateur avec l'email et le mot de passe
export async function loginAPI(email, password) { // envoie l'email et le mot de passe pour se connecter
    return await fetch(`${API_URL}/users/login`, { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });
}