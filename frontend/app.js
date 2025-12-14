const API = "https://project-india-1.onrender.com/";

function loadIdeas() {
  fetch(`${API}/ideas`).then(r => r.json()).then(renderIdeas);
}

function addIdea() {
  fetch(`${API}/ideas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      description: desc.value,
      category: category.value
    })
  }).then(loadIdeas);
}

function vote(id) {
  fetch(`${API}/vote/${id}`, { method: "POST" }).then(loadIdeas);
}

function renderIdeas(ideas) {
  ideasDiv.innerHTML = "";
  ideas.forEach(i => {
    ideasDiv.innerHTML += `<div class='card'>
      <h3>${i.title}</h3>
      <p>${i.description}</p>
      <button onclick="vote('${i._id}')">👍 Vote (${i.votes})</button>
    </div>`;
  });
}

const ideasDiv = document.getElementById("ideas");
loadIdeas();
