const projects = [
   {
      title: 'Legends of Naga Realm',
      image: 'image/naga.jpg',
      alt: 'AI cinematic storytelling',
      description: 'AI-powered cinematic storytelling series inspired by Thai mythology.',
        skills: ['Generative AI', 'ChatGPT', 'Grok', 'Kling AI', 'Prompt Engineering', 'CapCut'],
        demo: 'https://www.tiktok.com/@naga.realm',
        code: 'naga.html',
        demoLabel: "↗ Watch Series",
        codeLabel: "→ Case Study"
    },
    {
        title: 'Resin Keychains',
        image: 'image/resin.png',
        alt: 'Resin Keychain Project',
        description: 'E commerce site for custom resin keychains.',
        skills: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML', 'CSS'],
        demo: 'https://resinshop.netlify.app/',
        code: 'https://github.com/ssaipin/resin-shop'
    },
 
    {
        title: 'Music Player',
        image: 'image/music-player.png',
        alt: 'Music Player Project',
        description: 'A web based music player application built with React, CSS, and JavaScript.',
        skills: ['React', 'CSS', 'JavaScript', 'iTunes API', 'Spotify API', 'Pixel Art'],
        demo: 'https://tape-player.netlify.app/',
        code: 'https://github.com/ssaipin/music-player'
    },
    {
        title: 'Ninja Fruit',
        image: 'image/ninja.jpg',
        alt: 'Hand Tracking Project',
        description: 'A hand tracking fruit slicing game inspired by Fruit Ninja.',
        skills: ['Python', 'OpenCV', 'Mediapipe', 'Numpy', 'Procreate'],
        demo: 'ninja.mp4',
        code: 'https://github.com/ssaipin/ninja-fruit-'
    },
    {
        title: 'Rock Scissor Paper Game',
        image: 'image/game.png',
        alt: 'Rock Scissor Paper Game Project',
        description: `A rock scissor paper game built with Python.`,
        skills: ['Python'],
        demo: 'https://github.com/ssaipin/rock-paper-scissors',
        code: 'https://github.com/ssaipin/rock-paper-scissors'
    },
    {
        title: 'Archery Academy',
        image: 'image/archery1.jpeg',
        alt: 'Archery Academy Project',
        description: 'Create a site architecture based on expected audience and desired content.',
        skills: ['HTML', 'CSS', 'Accessibility', 'Responsive Design'],
        demo: 'https://ssaipin.github.io/archery/',
        code: 'https://github.com/ssaipin/archery'
    },
     {
        title: 'CSS Animations',
        image: 'image/animation.jpeg',
        alt: 'Animations with CSS Project',
        description: 'Explore various CSS animations and transitions.',
        skills: ['HTML', 'CSS', 'Animations'],
        demo: 'https://transition-css.netlify.app/',
        code: 'https://github.com/ssaipin/animation'
    },
    {
        title: 'Adopt A Dog',
        image: 'image/adopt.png',
        alt: 'Adopt A Dog Project',
        description: `Create click handlers that alerts dog's info and total price when "Adopt" button is clicked.`,
        skills: ['HTML', 'CSS', 'Javascript', 'Responsive Design'],
        demo: 'https://ssaipin.github.io/html200-adopt-a-dog/',
        code: 'https://github.com/ssaipin/html200-adopt-a-dog'
    },
    {
        title: 'Weather App',
        image: 'image/weather.jpeg',
        alt: 'Weather App Project',
        description: `Real time weather application using Vue.js, Nuxt.js and OpenWeatherMap API.`,
        skills: ['HTML', 'CSS', 'Javascript', 'API', 'JSON', 'Vue', 'Nuxt', 'SEO'],
        demo: 'https://gao-weather-app.netlify.app/',
        code: 'https://github.com/ssaipin/weather-app'
    },
    {
        title: 'Spaceship Game',
        image: 'image/spaceship.png',
        alt: 'Spaceship Game Project',
        description: `A fun spaceship game built with HTML, CSS, and JavaScript.`,
        skills: ['HTML', 'CSS', 'Javascript', 'Canvas'],
        demo: 'https://ssaipin.github.io/spaceship-game/',
        code: 'https://github.com/ssaipin/spaceship-game'
    },
    {
        title: 'Food Fortune Stick',
        image: 'image/stick.png',
        alt: 'Food Fortune Stick Project',
        description: `A fun food fortune stick game built with React, CSS, and JavaScript.`,
        skills: ['HTML', 'CSS', 'Javascript', 'React', 'Tailwind CSS'],
        demo: 'https://food-fortune-stick.netlify.app/',
        code: 'https://github.com/ssaipin/food-fortune-stick'
    },
    {
        title: 'Pokemon Generator',
        image: 'image/poke.png',
        alt: 'Pokemon Generator Project',
        description: `A Pokemon generator app built with HTML, CSS, and JavaScript.`,
        skills: ['HTML', 'CSS', 'Javascript', 'API'],
        demo: 'https://ssaipin.github.io/pokemon/',
        code: 'https://github.com/ssaipin/pokemon'
    },
    {
        title: 'Starwars Generator',
        image: 'image/star.png',
        alt: 'Starwars Generator Project',
        description: `A Starwars character generator app built with HTML, CSS, and JavaScript.`,
        skills: ['HTML', 'CSS', 'Javascript', 'React', 'API', 'JSON'],
        demo: 'https://ssaipin.github.io/starwars/',
        code: 'https://github.com/ssaipin/starwars'
    }
]

const projectGrid = document.getElementById("project-grid");

projects.forEach(project => {
  projectGrid.innerHTML += `
    <div class="project-card">
      <div class="project-image">
        <img src="${project.image}" alt="${project.alt}">
      </div>

      <div class="project-content">
        <h2>${project.title}</h2>
        <p>${project.description}</p>

        <div class="skill-tag">
          ${project.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}
        </div>

        <div class="project-links">
          <a href="${project.demo}" target="_blank">
            ${project.demoLabel || "↗ Demo"}
          </a>
          <a href="${project.code}" target="_blank">
            ${project.codeLabel || "→ Code"}
          </a>
        </div>
      </div>
    </div>
  `;
});
