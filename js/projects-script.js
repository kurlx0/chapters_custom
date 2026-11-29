const projectsContent = document.getElementById('projects-content');
const singleProjectElement = document.getElementById('single-project-element');
const singleProjectDisplay = document.getElementById('single-project-display')
let projectsArray = [];
// const projectsCard = document.getElementById('projects-card');
// const divProjectCard = document.createHtmlElement('div')

// console.log(projectsCard);

// projectsContent.textContent += `${projectsCard}`;

const cardElements = [
	{
		src: "PRINCE'S_BURGER.PNG",
		title: "Digital Compaigns",
		id: 0,
		images: {
			0: "pictures/projects/digital_compaign/PRINCE'S_BURGER.PNG",
			1: "pictures/projects/digital_compaign/PRINCE'S_BURGER_2.PNG",
			2: "pictures/projects/digital_compaign/PRINCE'S_BURGER.PNG"
		}
	},
	{
		src: "APE_LOGO.PNG",
		title: "Branding",
		id: 1,
		images: {
			0: "pictures/projects/branding/APE_LOGO.PNG",
			1: "pictures/projects/branding/GRATEMAKE_FILM.PNG",
			2: "pictures/projects/branding/IMG_6996.PNG"
		}
	},
	{
		src: "MEEME_RIDES.PNG",
		title: "Posters",
		id: 2,
		images: {
			0: "pictures/projects/posters/MEEME_RIDES.PNG",
			1: "pictures/projects/posters/MEEME_RIDES.PNG",
			2: "pictures/projects/posters/MEEME_RIDES.PNG"
		}
	},
	{
		src: "PVC_ID.PNG",
		title: "Printing",
		id: 3,
		images: {
			0: "pictures/projects/printing/PVC_ID.PNG",
			1: "pictures/projects/printing/PVC_ID.PNG",
			2: "pictures/projects/printing/PVC_ID.PNG"
		}
	},
	{
		src: "PVC_ID.PNG",
		title: "Printing",
		id: 4,
		images: {
			0: "pictures/projects/printing/PVC_ID.PNG",
			1: "pictures/projects/printing/PVC_ID.PNG",
			2: "pictures/projects/printing/PVC_ID.PNG"
		}
	},
	{
		src: "PVC_ID.PNG",
		title: "Printing",
		id: 5,
		images: {
			0: "pictures/projects/printing/PVC_ID.PNG",
			1: "pictures/projects/printing/PVC_ID.PNG",
			2: "pictures/projects/printing/PVC_ID.PNG"
		}
	},
	{
		src: "PVC_ID.PNG",
		title: "Printing",
		id: 6,
		images: {
			0: "pictures/projects/printing/PVC_ID.PNG",
			1: "pictures/projects/printing/PVC_ID.PNG",
			2: "pictures/projects/printing/PVC_ID.PNG"
		}
	}

]

const card = (src, title, id) => { 
	const cardEl = `
		<div id="projects-card-${id}" class="projects-card">
			<img src="pictures/projects/${src}">
			<div class="text">
				<h4>${title}</h4>
			</div>
		</div>
	`
	// projectsArray.push(cardEl);
	return cardEl
}


for (i = 0; i < cardElements.length; i++) {
	projectsContent.innerHTML += card(cardElements[i].src, cardElements[i].title, cardElements[i].id);
	projectsArray.push(`projects-card-${cardElements[i].id}`);
	// console.log(i);
	console.log(projectsArray);
}

console.log(projectsArray);

projectsArray.forEach((el, i) => {
	// projectsArray[i]

	let currentEl = document.getElementById(el);
	console.log(currentEl)

	currentEl.addEventListener('click', () => {
		console.log(`Element ${i} clicked!`);
		// singleProjectDisplay.style.visibility = 'visible';
		// singleProjectDisplay.style.width = '100%';
		// singleProjectDisplay.style.borderTopRightRadius = '0';
		// singleProjectDisplay.style.transition = '0.7s';
		singleProjectDisplay.classList.add('visible');
		// const elements = 
		singleProjectElement.innerHTML = ''

		for (j = 0; j < Object.keys(cardElements[i].images).length; j++) {
			console.log(j);
			singleProjectElement.innerHTML += `<img src="${cardElements[i].images[j]}">`
		}

	})

	// for ( let j = 0; j < projectsArray.length; j++ ) {
	// 	projectsArray[j].innerHTML = '';
	// };
	
});

// projectsArray.forEach.addEventListener('click', () => {
// 	singleProjectElement.style.visibity = visible;
// 	console.log("Clicked")
// });

const internalNav = document.getElementById('internal-nav');

internalNav.addEventListener('click', () => {
	// singleProjectDisplay.style.visibility = 'hidden';
	singleProjectDisplay.classList.remove('visible')
});

const leftArrow = document.getElementById('left-arrow');
const rightArrow = document.getElementById('right-arrow');

// const scrollImgElements = (dir) => {};

leftArrow.addEventListener('click', () => {
	singleProjectElement.scrollLeft -= ((window.screen.width++) - 60);
});

rightArrow.addEventListener('click', () => {
	singleProjectElement.scrollLeft += ((window.screen.width++) - 60);
});