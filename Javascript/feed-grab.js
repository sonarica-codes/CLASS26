document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.scroll-track');
  let isDown = false, startX, scrollLeft;

    track.addEventListener('wheel', (e) => {
    e.preventDefault();
    track.style.scrollSnapType = 'none';
    track.scrollLeft += e.deltaY * 1.2; // 1.2 = scroll speed, adjust as needed
    clearTimeout(track._wheelTimer);
    track._wheelTimer = setTimeout(() => {
        track.style.scrollSnapType = 'x mandatory';
        track.style.scrollBehavior = 'smooth';
        const cardWidth = track.querySelector('.class-card').offsetWidth + 14;
        const nearest = Math.round(track.scrollLeft / cardWidth) * cardWidth;
        track.scrollLeft = nearest;
        setTimeout(() => track.style.scrollBehavior = '', 400);
    }, 150); // 150ms after scroll stops, snap to nearest card
    }, { passive: false });


  track.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
    track.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mouseup', () => {
    isDown = false;
    track.style.cursor = 'grab';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.scrollLeft = scrollLeft - walk;
  });
});



/* alt 1

document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.scroll-track');
  let isDown = false, startX, scrollLeft;

  track.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
    track.style.cursor = 'grabbing';
    track.style.scrollSnapType = 'none'; // disable snapping while dragging
    e.preventDefault();
  });

  document.addEventListener('mouseup', () => {
    isDown = false;
    track.style.cursor = 'grab';
    track.style.scrollSnapType = 'x mandatory'; // re-enable after release
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.scrollLeft = scrollLeft - walk;
  });
});

*/
/* alt 2

document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.scroll-track');
  let isDown = false, startX, scrollLeft;
  let velX = 0, lastX = 0, rafId;

  track.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
    lastX = e.pageX;
    velX = 0;
    track.style.cursor = 'grabbing';
    track.style.scrollSnapType = 'none';
    cancelAnimationFrame(rafId);
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    velX = e.pageX - lastX;   // track velocity
    lastX = e.pageX;
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });

  document.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    track.style.cursor = 'grab';
    glide();
  });

  function glide() {
    if (Math.abs(velX) < 0.5) {
      // velocity died out — now snap
      track.style.scrollSnapType = 'x mandatory';
      track.style.scrollBehavior = 'smooth';
      const cardWidth = track.querySelector('.class-card').offsetWidth + 14; // 14 = gap
      const nearest = Math.round(track.scrollLeft / cardWidth) * cardWidth;
      track.scrollLeft = nearest;
      setTimeout(() => track.style.scrollBehavior = '', 400);
      return;
    }
    velX *= 0.92;              // friction — lower = stops faster, higher = glides longer
    track.scrollLeft -= velX;
    rafId = requestAnimationFrame(glide);
  }
});

*/

const tooltip = document.createElement('div');
tooltip.className = 'tooltip';
document.body.appendChild(tooltip);

document.querySelectorAll('.card-title').forEach((title) => {
  title.addEventListener('mouseenter', () => {
    if (title.scrollHeight > title.clientHeight) { // only if text is truncated
      tooltip.textContent = title.textContent;
      tooltip.classList.add('visible');
    }
  });

  title.addEventListener('mousemove', (e) => {
    tooltip.style.left = e.clientX + 12 + 'px';
    tooltip.style.top  = e.clientY - tooltip.offsetHeight - 8 + 'px';
  });

  title.addEventListener('mouseleave', () => {
    tooltip.classList.remove('visible');
  });
});