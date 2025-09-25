// === Global Scope ===
var movies = [];

// === Hoisting ===
recommendMovies(); // Hoisted function
console.log("Hoisted rating var:", rating); // undefined
var rating = "This is hoisted with var";

// === Function Declaration (hoisted) ===
function recommendMovies() {
  const genre = document.getElementById("genreInput").value.trim().toLowerCase();
  const output = document.getElementById("output");

  if (!genre) {
    output.innerHTML = `<p>❌ Please enter a genre.</p>`;
    return;
  }

  // Local Scope: filteredMovies
  const filteredMovies = movies.filter(movie => movie.genre.toLowerCase() === genre); // filter() with arrow function

  if (filteredMovies.length === 0) {
    output.innerHTML = `<p>❌ No movies found in genre "${genre}".</p>`;
    return;
  }

  const titles = filteredMovies.map(m => m.title).join(", "); // map() + join()

  output.innerHTML = `
    <h3>🎥 Recommended ${genre.toUpperCase()} Movies</h3>
    <p>${titles}</p>
  `;
}

// === Add Movie Function ===
function addMovie(title, genre) {
  movies.push({ title, genre, rating: null }); // push()
  display(`✅ Movie "${title}" added to ${genre}.`);
}

// === Rate Movie ===
function rateMovie(title, newRating) {
  const movie = movies.find(m => m.title.toLowerCase() === title.toLowerCase());

  if (!movie) return display("❌ Movie not found.");
  if (newRating < 1 || newRating > 10) return display("⚠️ Rating must be between 1 and 10.");

  movie.rating = parseFloat(newRating);
  display(`⭐ Rated "${movie.title}" with ${movie.rating}/10`);
}

// === List All Movies ===
function listAllMovies() {
  const output = document.getElementById("output");
  output.innerHTML = `<h3>📋 All Movies</h3>`;

  if (movies.length === 0) {
    output.innerHTML += "<p>No movies added yet.</p>";
    return;
  }

  movies.forEach(movie => {
    output.innerHTML += `
      <div class="movie">
        <strong>${movie.title}</strong><br>
        Genre: ${movie.genre}<br>
        Rating: ${movie.rating !== null ? movie.rating : "Not rated"}
      </div>
    `;
  });
}

// === Average Rating ===
function showAverageRating() {
  const ratedMovies = movies.filter(m => m.rating !== null);
  if (ratedMovies.length === 0) return display("⚠️ No rated movies yet.");

  const avg = ratedMovies.reduce((sum, m) => sum + m.rating, 0) / ratedMovies.length; // reduce()
  display(`🎯 Average Rating: ${avg.toFixed(2)} out of 10`);
}

// === Top Rated Movies (some + sort) ===
function showTopRated() {
  const output = document.getElementById("output");

  if (!movies.some(m => m.rating > 9)) {
    output.innerHTML = `<p>❌ No movie rated above 9.</p>`;
    return;
  }

  const topMovies = [...movies]
    .filter(m => m.rating !== null)
    .sort((a, b) => b.rating - a.rating); // sort()

  output.innerHTML = "<h3>🔥 Top Rated Movies</h3>";
  topMovies.forEach(m => {
    if (m.rating > 9) {
      output.innerHTML += `
        <div class="movie">
          ${m.title} (${m.genre}) — ⭐ ${m.rating}
        </div>
      `;
    }
  });
}

// === UI Handlers ===
function handleAddMovie() {
  const title = document.getElementById("movieTitle").value.trim();
  const genre = document.getElementById("movieGenre").value.trim();

  if (!title || !genre) return display("❌ Please enter both title and genre.");
  addMovie(title, genre);
  document.getElementById("movieTitle").value = "";
  document.getElementById("movieGenre").value = "";
}

function handleRateMovie() {
  const title = document.getElementById("rateTitle").value.trim();
  const rating = parseFloat(document.getElementById("rateValue").value.trim());

  if (!title || isNaN(rating)) return display("❌ Enter a valid title and rating.");
  rateMovie(title, rating);
  document.getElementById("rateTitle").value = "";
  document.getElementById("rateValue").value = "";
}

// === Utility ===
function display(message) {
  document.getElementById("output").innerHTML = `<p>${message}</p>`;
}
