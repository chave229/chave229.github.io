const movies = [
  {
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    poster: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg",
    rating: 4.5,
    actors: ["Leonardo DiCaprio", "Elliot Page", "Tom Hardy"],
    top: false
  },
  {
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg",
    rating: 5,
    actors: ["Christian Bale", "Heath Ledger", "Gary Oldman"],
    top: true
  },
  {
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    poster: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg",
    rating: 4.7,
    actors: ["Matthew McConaughey", "Anne Hathaway"],
    top: false
  },
  {
    title: "GoodFellas",
    year: 1972,
    genre: "Crime",
    poster: "https://m.media-amazon.com/images/I/51rOnIjLqzL._AC_.jpg",
    rating: 4.9,
    actors: ["Robert De Niro", "Joe Pesci", "Ray Liotta"],
    top: true
  },
];

function displayMovies(movieArray) {
  const movieList = document.getElementById("movieList");
  movieList.innerHTML = "";

  movieArray.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}" />
      <h3>${movie.title}</h3>
      <p>${movie.year}</p>
      <p>${movie.genre}</p>
      <p>${"★".repeat(Math.floor(movie.rating))}${movie.rating % 1 >= 0.5 ? "½" : ""}</p>
    `;
    card.addEventListener("click", () => showPopup(movie));
    movieList.appendChild(card);
  });
}

function showPopup(movie) {
  document.getElementById("popup").classList.remove("hidden");
  document.getElementById("popupPoster").src = movie.poster;
  document.getElementById("popupTitle").textContent = movie.title;
  document.getElementById("popupYear").textContent = movie.year;
  document.getElementById("popupGenre").textContent = movie.genre;
  document.getElementById("popupRating").textContent = movie.rating;

  const actorList = document.getElementById("popupActors");
  actorList.innerHTML = "";
  movie.actors.forEach(actor => {
    const li = document.createElement("li");
    li.textContent = actor;
    actorList.appendChild(li);
  });
}

document.getElementById("searchButton").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = movies.filter(movie =>
    movie.title.toLowerCase().includes(query)
  );
  displayMovies(filtered);
});

document.getElementById("topMoviesLink").addEventListener("click", () => {
  const topRated = movies.filter(movie => movie.top);
  displayMovies(topRated);
});

document.getElementById("homeLink").addEventListener("click", () => {
  displayMovies(movies);
});

document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("popup").classList.add("hidden");
});

displayMovies(movies);

document.getElementById("genreSelect").addEventListener("change", () => {
  const selectedGenre = document.getElementById("genreSelect").value;

  if (selectedGenre === "all") {
    displayMovies(movies);
  } else {
    const filtered = movies.filter(movie => movie.genre === selectedGenre);
    displayMovies(filtered);
  }
});
    