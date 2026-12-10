const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// Automatic footer year
document.getElementById("year").textContent =
    new Date().getFullYear();


// DEMO VIDEOS
const demoVideos = {
    aqua: "video/aqua.mp4",
    floor: "video/floor.mp4",
    spin: "video/spin.mp4",
};

const videoModal = document.getElementById("videoModal");
const demoPlayer = document.getElementById("demoPlayer");
const closeVideo = document.getElementById("closeVideo");

// Open demo video
document.querySelectorAll(".demo-btn").forEach(button => {
    button.addEventListener("click", () => {
        const videoName = button.dataset.video;
        const videoPath = demoVideos[videoName];

        if (!videoPath) return;

        demoPlayer.src = videoPath;
        videoModal.classList.add("active");
        demoPlayer.play();
    });
});

// Close demo video
function closeDemoVideo() {
    demoPlayer.pause();
    demoPlayer.removeAttribute("src");
    demoPlayer.load();
    videoModal.classList.remove("active");
}

closeVideo.addEventListener("click", closeDemoVideo);

// Close when clicking outside video
videoModal.addEventListener("click", (event) => {
    if (event.target === videoModal) {
        closeDemoVideo();
    }
});