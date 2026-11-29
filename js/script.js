const navElipsis = document.getElementById("nav-elipsis");
const navCloseBtn = document.getElementById("nav-close-btn");
const containerQuery = document.getElementById("container-query");
const navBarContainer = document.getElementById("nav-bar-container");
const navQueryItems = document.querySelectorAll(".nav-query-item");

console.log(navQueryItems)

navQueryItems.forEach((el, i) => {
	// console.log(`${el.textContent} ${i}`)
	el.addEventListener('click', () => {
		// console.log(`${el.textContent} Button clicked!`);
		containerQuery.style.left = "-100vw";
	})
})

navElipsis.addEventListener('click', () => {
	console.log("Elipsis Clicked!");
	containerQuery.style.left = 0;
})

navCloseBtn.addEventListener('click', () => {
	console.log("Close Button Clicked!");
	containerQuery.style.left = "-100vw";
})

window.addEventListener('scroll', () => {

	if (window.scrollY > 100) {
		// console.log("scroll 2");
		navBarContainer.style.background = "#02102499"
		navBarContainer.style.padding = "10px 90px"
		navBarContainer.style.backdropFilter = "blur(10px)"
		navBarContainer.style.boxShadow = "1px -3px 30px var(--primary-color)"
	} else {
		navBarContainer.style.background = "none"
		navBarContainer.style.padding = "30px 50px"
		navBarContainer.style.backdropFilter = "unset"
		navBarContainer.style.boxShadow = "unset"
	}

})



const form = document.getElementById('contact-form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "7166c755-a696-4368-919e-5121db3efa66");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;
    submitBtn.style.filter = "opacity(0.5)";

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    submitBtn.style.filter = "opacity(0.75)";
    }
});




// SCROLL EFFECT - PARTNERS PAGE


const container = document.getElementById('partners-container');
const track = document.getElementById('partner-track');

const speed = 0.7; // Pixels per frame (adjust speed here)
let currentX = 0;
let isPaused = false;

// Pause scrolling on hover
container.addEventListener('mouseenter', () => isPaused = true);
container.addEventListener('mouseleave', () => isPaused = false);

// 1. Ensure enough elements exist to fill the container width + buffer space
function populateBuffer() {
  const originalItems = Array.from(track.children);
  while (track.scrollWidth < container.offsetWidth * 2) {
    originalItems.forEach(item => {
      const clone = item.cloneNode(true);
      track.appendChild(clone);
    });
  }
}

// 2. Horizontal Animation & DOM Recycling Loop
function animateMarquee() {
  if (!isPaused) {
    currentX -= speed;

    const firstItem = track.firstElementChild;
    if (firstItem) {
      // Read the exact horizontal column gap dynamically
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const firstItemTotalWidth = firstItem.offsetWidth + gap;

      // Once the first item has completely scrolled off-screen to the left:
      if (Math.abs(currentX) >= firstItemTotalWidth) {
        // Move the element from the front to the back of the track directly
        track.appendChild(firstItem);

        // Instantly compensate currentX back to prevent any jitter or jump
        currentX += firstItemTotalWidth;
      }
    }

    track.style.transform = `translate3d(${currentX}px, 0, 0)`;
  }

  requestAnimationFrame(animateMarquee);
}

// Initialize once layout and images load
window.addEventListener('load', () => {
  populateBuffer();
  requestAnimationFrame(animateMarquee);
});