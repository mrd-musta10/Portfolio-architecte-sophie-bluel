// assets/js/modal.js
import { displayWorks } from "./gallery.js";
export function initModal(editBtn, works, categories, onDeleteCallback, onAddCallback) {
    const modal = document.getElementById("modal");
    if (!modal) return;

    const modalClose = modal.querySelector(".modal-close");
    const btnAddPhotoView = document.getElementById("btn-add-photo");
    const modalGalleryView = document.getElementById("modal-gallery-view");
    const modalAddView = document.getElementById("modal-add-view");
    const modalBack = modal.querySelector(".modal-back");
    const inputUpload = document.getElementById("image-upload");
    const imagePreview = document.getElementById("image-preview");
    const uploadIcon = modal.querySelector(".upload-icon");
    const uploadBtn = modal.querySelector(".btn-upload");
    const uploadInfo = modal.querySelector(".upload-info");
    const modalGalleryContainer = modal.querySelector(".modal-gallery");
    
    const inputTitle = document.getElementById("photo-title");
    const selectCategory = document.getElementById("photo-category");
    const btnSubmit = document.getElementById("btn-submit-photo");
    const formAddPhoto = document.getElementById("form-add-photo");

    if (modalGalleryContainer && works) {
        displayWorks(works, modalGalleryContainer, true, onDeleteCallback);
    }

    // Remplissage du select des catégories
    if (selectCategory && categories) {
        selectCategory.innerHTML = '<option value=""></option>';
        categories.forEach(category => {
            const option = document.createElement("option");
            option.value = category.id;
            option.textContent = category.name;
            selectCategory.appendChild(option);
        });
    }

    // Aperçu de l'image choisie
    if (inputUpload && imagePreview) {
        inputUpload.addEventListener("change", () => {
            const file = inputUpload.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    imagePreview.src = e.target.result;
                    imagePreview.style.display = "block";
                    if (uploadIcon) uploadIcon.style.display = "none";
                    if (uploadBtn) uploadBtn.style.display = "none";
                    if (uploadInfo) uploadInfo.style.display = "none";
                };
                reader.readAsDataURL(file);
            }
            checkFormValidation();
        });
    }

    // Validation des champs du formulaire
    function checkFormValidation() {
        const isValid = Boolean(
            inputUpload &&
            inputTitle &&
            selectCategory &&
            inputUpload.files.length > 0 &&
            inputTitle.value.trim() !== "" &&
            selectCategory.value !== ""
        );

        if (btnSubmit) {
            btnSubmit.disabled = !isValid;
        }

        return isValid;
    }

    if (inputTitle) inputTitle.addEventListener("input", checkFormValidation);
    if (selectCategory) selectCategory.addEventListener("change", checkFormValidation);

    // Réinitialisation du formulaire d'ajout
    function resetAddForm() {
        if (formAddPhoto) formAddPhoto.reset();
        if (imagePreview) {
            imagePreview.src = "";
            imagePreview.style.display = "none";
        }
        if (uploadIcon) uploadIcon.style.display = "";
        if (uploadBtn) uploadBtn.style.display = "";
        if (uploadInfo) uploadInfo.style.display = "";
        if (btnSubmit) btnSubmit.disabled = true;
    }

    // Retour à la vue avec les vignettes
    function showGalleryView() {
        if (modalGalleryView && modalAddView) {
            modalGalleryView.style.display = "block";
            modalAddView.style.display = "none";
        }
    }

    // Fermeture de la modale
    function closeModal() {
        modal.style.display = "none";
        resetAddForm();
        showGalleryView();
    }

    if (!modal.dataset.listenerAttached) {
        modal.dataset.listenerAttached = "true";
        modal.addEventListener("click", (e) => {
            if (e.target === modal || e.target.closest(".modal-close")) {
                closeModal();
            }
            else if (e.target.closest("#btn-add-photo")) {
                if (modalGalleryView && modalAddView) {
                    modalGalleryView.style.display = "none";
                    modalAddView.style.display = "block";
                }
            }
            else if (e.target.closest(".modal-back")) {
                showGalleryView();
            }
        });
    }

    // Soumission du formulaire d'ajout
    if (formAddPhoto && !formAddPhoto.dataset.listenerAttached) {
        formAddPhoto.dataset.listenerAttached = "true";

        formAddPhoto.addEventListener("submit", async (e) => {
            e.preventDefault();
            if (!checkFormValidation()) {
                alert("Veuillez remplir tous les champs et sélectionner une image.");
                return;
            }
            const token = localStorage.getItem("token");
            const formData = new FormData();
            formData.append("image", inputUpload.files[0]);
            formData.append("title", inputTitle.value.trim());
            formData.append("category", selectCategory.value);

            if (onAddCallback) {
                await onAddCallback(formData, token);
                resetAddForm();
                showGalleryView();
            }
        });
    }

    if (editBtn) {
        editBtn.addEventListener("click", (e) => {
            e.preventDefault();
            modal.style.display = "flex";
            showGalleryView();
        });
    }

    if (modalClose) modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

    if (btnAddPhotoView && modalGalleryView && modalAddView) {
        btnAddPhotoView.addEventListener("click", () => {
            modalGalleryView.style.display = "none";
            modalAddView.style.display = "block";
        });
    }

    if (modalBack && modalGalleryView && modalAddView) {
        modalBack.addEventListener("click", () => {
            showGalleryView();
        });
    }
}