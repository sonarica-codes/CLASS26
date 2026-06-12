const track = document.querySelector(".logo-track");

let position = 0;
let baseSpeed = 1;
let scrollVelocity = 0;

let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;

    scrollVelocity += delta * 0.05;

    lastScrollY = currentScrollY;
});

function animate() {

    scrollVelocity *= 0.92;

    position -= baseSpeed + scrollVelocity;

    const halfWidth = track.scrollWidth / 2;

    if (Math.abs(position) >= halfWidth) {
        position += halfWidth;
    }

    track.style.transform = `translateX(${position}px)`;

    requestAnimationFrame(animate);
}

animate();