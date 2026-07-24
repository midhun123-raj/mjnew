const photos = [
    {
        id: "p1",
        category: "landscape",
        image: "photos/pic1.jpeg",
        downloadUrl: "photos/pic1.jpeg",
        title: "Sunset Beach",
        description: "This photo was taken at Kovalam Beach during sunset."
    },
    {
        id: "p2",
        category: "landscape",
        image: "photos/WhatsApp Image 2026-07-23 at 7.40.12 PM.jpeg",
        downloadUrl: "photos/WhatsApp Image 2026-07-23 at 7.40.12 PM.jpeg",
        title: "Mountain View",
        description: "A beautiful mountain view during my trip."
    },
    {
        id: "p3",
        category: "landscape",
        image: "photos/WhatsApp Image 2026-07-23 at 7.40.13 PM (1).jpeg",
        downloadUrl: "photos/WhatsApp Image 2026-07-23 at 7.40.13 PM (1).jpeg",
        title: "Waterfall",
        description: "A peaceful waterfall surrounded by nature."
    },
    {
        id: "p4",
        category: "portrait",
        image: "photos/WhatsApp Image 2026-07-23 at 7.40.13 PM.jpeg",
        downloadUrl: "photos/WhatsApp Image 2026-07-23 at 7.40.13 PM.jpeg",
        title: "Forest Trail",
        description: "A scenic forest trail full of greenery."
    },
    {
        id: "p5",
        category: "vintage",
        image: "photos/Screenshot 2026-07-23 234732.png",
        downloadUrl: "photos/Screenshot 2026-07-23 234732.png",
        title: "Forest Trail Alt",
        description: "Another angle of the scenic forest trail."
    }
];

let currentPhoto = 0;
let showOnlyLiked = false;

// Render gallery cards dynamically into gallery container
function renderGallery() {
    const galleryContainer = document.getElementById("galleryContainer");
    if (!galleryContainer) return;

    const favorites = JSON.parse(localStorage.getItem('favPresets') || '[]');

    galleryContainer.innerHTML = photos.map((photo, index) => {
        const isFav = favorites.includes(photo.id);
        
        return `
            <div class="photo-card" data-index="${index}" data-category="${photo.category}">
                <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(this, '${photo.id}')">
                    ${isFav ? '&#9829;' : '&#9825;'}
                </button>
                <img src="${photo.image}" alt="${photo.title}">
                <div class="card-body">
                    <h3>${photo.title}</h3>
                    <p>${photo.description}</p>
                    <a href="${photo.downloadUrl}" download="${photo.title}.jpg" class="btn-download" onclick="handleDownload(this)">
                        &darr; Download Preset
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

// Single active photo state manager (for slideshows if present)
function updatePhoto() {
    const photoImg = document.getElementById("photo");
    const titleEl = document.getElementById("title");
    const descEl = document.getElementById("description");
    const downloadBtn = document.getElementById("downloadBtn");
    
    if (!photoImg) return; 

    const card = document.querySelector(".gallery-card") || photoImg.parentElement;

    card.classList.remove("fade-slide");
    void card.offsetWidth; // Trigger reflow

    photoImg.src = photos[currentPhoto].image;
    photoImg.alt = photos[currentPhoto].title;
    if (titleEl) titleEl.textContent = photos[currentPhoto].title;
    if (descEl) descEl.textContent = photos[currentPhoto].description;
    if (downloadBtn) {
        downloadBtn.href = photos[currentPhoto].downloadUrl;
        downloadBtn.setAttribute("download", `${photos[currentPhoto].title}.jpg`);
    }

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

// 1. Toggle Favorite/Like & Update Storage
function toggleFavorite(btn, presetId) {
    btn.classList.toggle('active');
    let favorites = JSON.parse(localStorage.getItem('favPresets') || '[]');
    
    if (btn.classList.contains('active')) {
        btn.innerHTML = '&#9829;'; // Filled heart
        if (!favorites.includes(presetId)) favorites.push(presetId);
        if (typeof showToast === 'function') showToast('Added to liked presets!');
    } else {
        btn.innerHTML = '&#9825;'; // Empty heart
        const index = favorites.indexOf(presetId);
        if (index > -1) favorites.splice(index, 1);
        if (typeof showToast === 'function') showToast('Removed from liked presets');
    }
    
    localStorage.setItem('favPresets', JSON.stringify(favorites));
    updateLikedCounter();
    filterPresets();
}

// 2. Update Header Badge Counter
function updateLikedCounter() {
    const favorites = JSON.parse(localStorage.getItem('favPresets') || '[]');
    const counterEl = document.getElementById('likedCount');
    if (counterEl) {
        counterEl.innerText = favorites.length;
    }
}

// 3. Toggle "Liked Presets Only" Mode
function toggleLikedFilter() {
    showOnlyLiked = !showOnlyLiked;
    const btn = document.getElementById('showLikedBtn');
    
    if (showOnlyLiked) {
        btn.classList.add('active-filter');
    } else {
        btn.classList.remove('active-filter');
    }
    
    filterPresets();
}

// 4. Combined Filter Function (Search + Category + Liked)
function filterPresets() {
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categoryFilter');
    
    const searchValue = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const categoryValue = categorySelect ? categorySelect.value.toLowerCase() : 'all';
    const favorites = JSON.parse(localStorage.getItem('favPresets') || '[]');
    const cards = document.querySelectorAll('.photo-card');

    cards.forEach(card => {
        const title = card.querySelector('h3') ? card.querySelector('h3').innerText.toLowerCase() : '';
        const desc = card.querySelector('p') ? card.querySelector('p').innerText.toLowerCase() : '';
        const category = card.dataset.category ? card.dataset.category.toLowerCase() : '';
        const presetIndex = card.dataset.index;
        
        const presetId = (photos[presetIndex]) ? photos[presetIndex].id : null;

        const matchesSearch = title.includes(searchValue) || desc.includes(searchValue);
        const matchesCategory = categoryValue === 'all' || category === categoryValue;
        const matchesLiked = !showOnlyLiked || (presetId && favorites.includes(presetId));

        if (matchesSearch && matchesCategory && matchesLiked) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// Initial Load Handler
document.addEventListener("DOMContentLoaded", () => {
    renderGallery();
    updatePhoto();
    updateLikedCounter();
});
