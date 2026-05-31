const projects = [
  {
    title: "Portfolio Website",
    description: "A responsive personal portfolio built using HTML, CSS, and JavaScript."
  },
  {
    title: "Admin Dashboard UI",
    description: "A modern dashboard interface with clean layout and responsive design."
  },
  {
    title: "JavaScript Mini Projects",
    description: "A collection of small coding projects like calculators, to-do apps, and interactive tools."
  },
  {
    title: "Programming Practice Projects",
    description: "Some of my programming projects include experiments with HTML, CSS, and JavaScript to improve my skills."
  }
];

function loadProjects() {
  const container = document.querySelector(".grid");
  container.innerHTML = "";

  projects.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description}</p>
    `;

    container.appendChild(card);
  });
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("show");
}

loadProjects();