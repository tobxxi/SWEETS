
// =================================
// SWEETS - GALERÍA INTERACTIVA
// =================================

// 1. ARRAY DE OBJETOS CON LOS POSTRES

const desserts = [
    {
        name: "Cheesecake de frutos rojos",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1000&q=85",
        description: "Una combinación cremosa y delicada con frutas frescas."
    },
    {
        name: "Brownies de chocolate",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85",
        description: "Intensos, húmedos y perfectos para los amantes del chocolate."
    },
    {
        name: "Cookies con chips",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1000&q=85",
        description: "Galletitas doradas con deliciosos chips de chocolate."
    },
    {
        name: "Donas glaseadas",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=85",
        description: "Pequeños bocados dulces llenos de color."
    },
    {
        name: "Muffins dulces",
        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1000&q=85",
        description: "Suaves, esponjosos y recién horneados."
    },
    {
        name: "Torta de frutillas",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85",
        description: "Una preparación fresca con crema y frutillas."
    }
];

// 2. SELECCIONAR LOS ELEMENTOS DEL HTML

const galleryContainer = document.getElementById("galleryContainer");
const galleryModal = document.getElementById("galleryModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const imageCounter = document.getElementById("imageCounter");

const closeModalButton = document.getElementById("closeModal");
const previousButton = document.getElementById("previousImage");
const nextButton = document.getElementById("nextImage");

// 3. VARIABLE PARA RECORDAR LA IMAGEN ACTUAL

let currentImage = 0;

// 4. GENERAR LAS TARJETAS DINÁMICAMENTE

function createGallery() {

    galleryContainer.innerHTML = "";

    desserts.forEach((dessert, index) => {

        const column = document.createElement("div");
        column.className = "col-md-6 col-lg-4";

        column.innerHTML = `
            <button class="gallery-card" type="button"
                data-index="${index}"
                aria-label="Ver ${dessert.name}">

                <img src="${dessert.image}" alt="${dessert.name}">

                <span>${dessert.name}</span>

            </button>
        `;

        galleryContainer.appendChild(column);
    });
}

// 5. MOSTRAR UNA IMAGEN EN LA VENTANA AMPLIADA

function showImage(index) {

    currentImage = index;

    const dessert = desserts[currentImage];

    modalImage.src = dessert.image;
    modalImage.alt = dessert.name;

    modalTitle.textContent = dessert.name;
    modalDescription.textContent = dessert.description;

    imageCounter.textContent =
        `Imagen ${currentImage + 1} de ${desserts.length}`;
}

// 6. ABRIR LA GALERÍA

function openGallery(index) {

    showImage(index);

    galleryModal.classList.add("active");
    galleryModal.setAttribute("aria-hidden", "false");

    closeModalButton.focus();

    document.body.style.overflow = "hidden";
}

// 7. CERRAR LA GALERÍA

function closeGallery() {

    galleryModal.classList.remove("active");
    galleryModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

// 8. PASAR A LA IMAGEN SIGUIENTE

function nextImage() {

    currentImage++;

    if (currentImage >= desserts.length) {
        currentImage = 0;
    }

    showImage(currentImage);
}

// 9. VOLVER A LA IMAGEN ANTERIOR

function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = desserts.length - 1;
    }

    showImage(currentImage);
}

// 10. DETECTAR LOS CLICKS EN LAS TARJETAS

galleryContainer.addEventListener("click", function(event) {

    const card = event.target.closest(".gallery-card");

    if (card) {
        const index = Number(card.dataset.index);
        openGallery(index);
    }

});

// 11. CONECTAR LOS BOTONES

closeModalButton.addEventListener("click", closeGallery);

nextButton.addEventListener("click", nextImage);

previousButton.addEventListener("click", previousImage);

// 12. CERRAR AL HACER CLIC FUERA DE LA IMAGEN

galleryModal.addEventListener("click", function(event) {

    if (event.target === galleryModal) {
        closeGallery();
    }

});

// 13. PERMITIR NAVEGAR CON EL TECLADO

document.addEventListener("keydown", function(event) {

    if (!galleryModal.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeGallery();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

});

// 14. INICIAR LA GALERÍA

createGallery();
