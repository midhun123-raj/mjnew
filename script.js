const photos = [
    {
        image: "images/photo1.jpg",
        title: "Sunset Beach",
        description: "This photo was taken at Kovalam Beach during sunset."
    },
    {
        image: "images/photo2.jpg",
        title: "Mountain View",
        description: "Beautiful mountains during my vacation."
    },
    {
        image: "images/photo3.jpg",
        title: "Green Forest",
        description: "A peaceful forest with beautiful greenery."
    },
    {
        image: "images/photo4.jpg",
        title: "City Lights",
        description: "The city glowing beautifully at night."
    }
];

let currentPhoto = 0;

function updatePhoto() {
    const photoImg = document.getElementById("photo");
    const titleEl = document.getElementById("title");
    const descEl = document.getElementById("description");
    
    // Select container or target elements to animate
    const card = document.querySelector(".gallery-card") || photoImg.parentElement;

    // 1. Remove animation class to reset state
    card.classList.remove("fade-slide");

    // 2. Trigger reflow to restart CSS animation synchronously
    void card.offsetWidth;

    // 3. Update image and text content
    photoImg.src = photos[currentPhoto].image;
    titleEl.textContent = photos[currentPhoto].title;
    descEl.textContent = photos[currentPhoto].description;

    // 4. Re-add animation class
    card.classList.add("fade-slide");
}

function showPhoto() {
    currentPhoto = (currentPhoto + 1) % photos.length;
    updatePhoto();
}

function previousPhoto() {
    currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
    updatePhoto();
}

// Initial load
document.addEventListener("DOMContentLoaded", () => {
    updatePhoto();
});