const container = document.getElementById("post-container");

// Fetch & Display
fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((posts) => {
    posts.forEach((post) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.id = `post-${post.id}`;
      card.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <button onclick="editPost(${post.id})">Edit</button>
        <button onclick="deletePost(${post.id})">Delete</button>
      `;
      container.appendChild(card);
    });
  });

// Edit Function
function editPost(id) {
    // Edited editPost function for testing
    const newTitle = prompt("Enter new title:");
    if (!newTitle) return;
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "PUT",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle })
    })
    .then(response => response.json())
    .then(() => {
        document.querySelector(`#post-${id} h3`).innerText = newTitle;
    });
}

// Delete Function
function deletePost(id) {
  fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { method: "DELETE" })
    .then(() => {
      const card = document.getElementById(`post-${id}`);
      if (card) card.remove();
    });
}

