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
			2: "pictures/projects/digital_compaign/01.JPEG",
			3: "pictures/projects/digital_compaign/02.JPEG",
			4: "pictures/projects/digital_compaign/03.JPEG",
			5: "pictures/projects/digital_compaign/04.JPEG",
			6: "pictures/projects/digital_compaign/05.JPEG",
			7: "pictures/projects/digital_compaign/06.JPEG"
		}
	},
	{
		src: "APE_LOGO.PNG",
		title: "Branding",
		id: 1,
		images: {
			0: "pictures/projects/branding/01.JPEG",
			1: "pictures/projects/branding/02.JPEG",
			2: "pictures/projects/branding/03.PNG",
			3: "pictures/projects/branding/04.PNG",
			4: "pictures/projects/branding/05.PNG"
		}
	},
	{
		src: "MEEME_RIDES.PNG",
		title: "Posters",
		id: 2,
		images: {
			0: "pictures/projects/posters/MEEME_RIDES.PNG",
			1: "pictures/projects/posters/01.JPEG",
			2: "pictures/projects/posters/02.JPEG",
			3: "pictures/projects/posters/03.JPEG"
		}
	},
	{
		src: "PVC_ID.PNG",
		title: "Printing",
		id: 3,
		images: {
			0: "pictures/projects/printing/PVC_ID.PNG",
			1: "pictures/projects/printing/01.JPEG",
			2: "pictures/projects/printing/02.JPEG",
			2: "pictures/projects/printing/03.JPEG",
			4: "pictures/projects/printing/04.JPEG",
			5: "pictures/projects/printing/05.JPEG",
			6: "pictures/projects/printing/06.JPEG",
			7: "pictures/projects/printing/07.JPEG",
			8: "pictures/projects/printing/08.JPEG",
			9: "pictures/projects/printing/09.JPEG",
			10: "pictures/projects/printing/10.JPEG",
			11: "pictures/projects/printing/11.JPEG",
			12: "pictures/projects/printing/12.JPEG",
			13: "pictures/projects/printing/13.JPEG",
			14: "pictures/projects/printing/14.JPEG",
			15: "pictures/projects/printing/15.JPEG",
			16: "pictures/projects/printing/16.JPEG",
			17: "pictures/projects/printing/17.JPEG",
			18: "pictures/projects/printing/18.JPEG",
			19: "pictures/projects/printing/19.JPEG",
			20: "pictures/projects/printing/20.JPEG",
			21: "pictures/projects/printing/21.JPEG",
			22: "pictures/projects/printing/22.JPEG"
		}
	},
	{
		src: "design_01.JPEG",
		title: "Designing",
		id: 4,
		images: {
			0: "pictures/projects/designing/01.JPEG",
			1: "pictures/projects/designing/02.JPEG",
			2: "pictures/projects/designing/03.JPEG",
			3: "pictures/projects/designing/04.JPEG",
			4: "pictures/projects/designing/05.JPEG",
			5: "pictures/projects/designing/06.JPEG",
			6: "pictures/projects/designing/07.JPEG",
			7: "pictures/projects/designing/08.JPEG",
			8: "pictures/projects/designing/09.JPEG",
			9: "pictures/projects/designing/19.JPEG",
			10: "pictures/projects/designing/10.JPEG",
			11: "pictures/projects/designing/11.JPEG",
			12: "pictures/projects/designing/12.JPEG",
			13: "pictures/projects/designing/13.JPEG",
			14: "pictures/projects/designing/14.JPEG",
			15: "pictures/projects/designing/15.JPEG",
			16: "pictures/projects/designing/16.JPEG",
			17: "pictures/projects/designing/17.JPEG",
			18: "pictures/projects/designing/18.JPEG"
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
	// console.log(projectsArray);
}

console.log(projectsArray);

projectsArray.forEach((el, i) => {
	// projectsArray[i]

	let currentEl = document.getElementById(el);
	// console.log(currentEl)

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
			singleProjectElement.innerHTML += `
				<div class="single-el-container">
					<img src="${cardElements[i].images[j]}">
				</div>
			`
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
	// singleProjectElement.scrollLeft -= ((window.screen.width++) - 60);
	singleProjectElement.scrollLeft -= window.screen.width;
});

rightArrow.addEventListener('click', () => {
	singleProjectElement.scrollLeft += window.screen.width;
});