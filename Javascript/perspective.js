const logo = document.querySelector('.Hero_Logo');

document.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;

  const maxRotation = 1.5; // subtle movement

  const rotateY = x * maxRotation * 4;
  const rotateX = -y * maxRotation * 2;

  logo.style.transform = `
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
  `;
});

/*  THIS IS FOR ONLY GOVERING THE DIV
const hero = document.querySelector('.Hero');
const logo = document.querySelector('.Hero_Logo');

hero.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();

  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;

  const maxRotation = 3; // much smaller

  const rotateY = x * maxRotation * 2;
  const rotateX = -y * maxRotation * 2;

  logo.style.transform = `
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
  `;
});

hero.addEventListener('mouseleave', () => {
  logo.style.transform = 'rotateX(0deg) rotateY(0deg)';
});

*/

const images = document.querySelectorAll('.tech img');

document.addEventListener('mousemove', (e) => {
  images.forEach(img => {
    const rect = img.getBoundingClientRect();

    // Center of the image
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Mouse position relative to image center
    const x = (e.clientX - centerX) / (rect.width / 2);
    const y = (e.clientY - centerY) / (rect.height / 2);

    // Clamp values
    const clampedX = Math.max(-1, Math.min(1, x));
    const clampedY = Math.max(-1, Math.min(1, y));

    img.style.transform = `
      perspective(1200px)
      rotateY(${clampedX * 6}deg)
      rotateX(${-clampedY * 6}deg)
    `;
  });
});