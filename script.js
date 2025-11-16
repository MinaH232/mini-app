document.addEventListener("DOMContentLoaded", () => {
  const movies = [
  { title: "Inception", year: 2010, poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { title: "The Matrix", year: 1999, poster: "https://m.media-amazon.com/images/I/51EG732BV3L.jpg" },
  { title: "Interstellar", year: 2014, poster: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg" },
  { title: "Avengers: Endgame", year: 2019, poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg" },
  { title: "The Dark Knight", year: 2008, poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" }
];


    const container = document.getElementById("movie-container");

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="info">
                <h3>${movie.title}</h3>
                <p>Year: ${movie.year}</p>
            </div>
        `;
        container.appendChild(card);
    });

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle");
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
});
