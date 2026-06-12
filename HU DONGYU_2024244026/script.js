const hero = document.querySelector("#hero");

hero.addEventListener("mousemove",(e)=>{

    const x = (e.clientX/window.innerWidth -0.5)*20;
    const y = (e.clientY/window.innerHeight-0.5)*20;

    hero.style.backgroundPosition =
      `${50+x}% ${50+y}%`;
});


fetch('data/projects.json')
  .then(function (response) {
    return response.json();
  })
  .then(function (projects) {
    renderProjects(projects);
  })
  .catch(function (error) {
    console.error('projects.json 을 불러오지 못했습니다:', error);
  });

  gsap.registerPlugin(ScrollTrigger);

gsap.from(".about-image",{
    y:100,
    opacity:0,

    duration:1.2,

    scrollTrigger:{
        trigger:"#about",
        start:"top 80%"
    }
});

gsap.from(".about-content",{
    y:100,
    opacity:0,

    duration:1.2,

    delay:0.2,

    scrollTrigger:{
        trigger:"#about",
        start:"top 80%"
    }
});

gsap.to(".about-image img",{

    y:-120,

    ease:"none",

    scrollTrigger:{
        trigger:"#about",
        scrub:true
    }
});




function renderProjects(projects) {
  const list = document.querySelector('#project-list');

  projects.forEach(function (project) {
    const li = document.createElement('li');

    if (project.featured) {
      li.classList.add('featured');
    }

    li.innerHTML = `
      <a href="project.html?id=${project.id}">
        <img src="${project.thumbnail}" alt="${project.title} 썸네일">
        <div class="card-overlay">
          <h3>${project.title}</h3>
        </div>
      </a>
    `;

    list.appendChild(li);
  });
}



const navbar = document.querySelector('#navbar');
const topBtn = document.querySelector('.back-to-top-btn');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    topBtn.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    topBtn.classList.remove('visible');
  }
});



// const cursor = document.querySelector('.custom-cursor');

// window.addEventListener('mousemove', function (e) {
//   cursor.style.left = e.clientX + 'px';
//   cursor.style.top  = e.clientY + 'px';
// });

const projectsSection = document.querySelector('#projects');

projectsSection.addEventListener('mouseover', function (e) {
  if (e.target.closest('#project-list li')) {
    cursor.style.transform = 'translate(-50%, -50%) scale(3)';
    cursor.style.backgroundColor = 'rgba(0, 123, 255, 0.2)';
  }
});

projectsSection.addEventListener('mouseout', function (e) {
  if (e.target.closest('#project-list li')) {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursor.style.backgroundColor = '#007bff';
  }
});

