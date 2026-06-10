const movieInput = document.getElementById("movieInput");
const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.getElementById("movieContainer");
const loading = document.getElementById("loading");

const movieModal = document.getElementById("movieModal");
const movieDetails = document.getElementById("movieDetails");
const closeModal = document.getElementById("closeModal");

const resultCount = document.getElementById("resultCount");
const favoritesContainer = document.getElementById("favoritesContainer");

const API_KEY = "b1c044e3";

let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

function renderFavorites() {

    favoritesContainer.innerHTML = "";

    favorites.forEach(function (movie, index) {

        const card = document.createElement("div");

        card.classList.add("favorite-card");

        const image = document.createElement("img");
        image.src = movie.Poster;
        image.alt = movie.Title;

        const title = document.createElement("p");
        title.textContent = movie.Title;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "❌ Remove";
        removeBtn.classList.add("remove-btn");

        removeBtn.addEventListener("click", function () {

            favorites.splice(index, 1);

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            );

            renderFavorites();

        });

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(removeBtn);

        favoritesContainer.appendChild(card);

    });

}
async function searchMovies() {

    const movieName = movieInput.value.trim();

    if (movieName === "") {
        alert("Please enter a movie name");
        return;
    }

    movieContainer.innerHTML = "";
    loading.style.display = "block";

    try {

        const response =
            await fetch(
                `https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`
            );

        const data = await response.json();

        loading.style.display = "none";

        if (data.Response === "False") {

            resultCount.textContent =
                "Found 0 Movies";

            movieContainer.innerHTML =
                "<h2>Movie Not Found</h2>";

            return;
        }

        resultCount.textContent =
            `Found ${data.Search.length} Movies`;

        data.Search.forEach(function (movie) {

            const card =
                document.createElement("div");

            card.classList.add("movie-card");

            card.innerHTML = `
                <img
                    src="${movie.Poster}"
                    alt="${movie.Title}"
                >

                <div class="movie-info">

                    <h3>${movie.Title}</h3>

                    <p>📅 ${movie.Year}</p>

                </div>
            `;

            const heart =
                document.createElement("button");

            heart.innerHTML =
                "❤️ Favorite";

            heart.classList.add(
                "favorite-btn"
            );

            heart.addEventListener(
                "click",
                function (event) {

                    event.stopPropagation();

                    const exists =
                        favorites.find(
                            fav =>
                                fav.imdbID ===
                                movie.imdbID
                        );

                    if (!exists) {

                        favorites.push(movie);

                        localStorage.setItem(
                            "favorites",
                            JSON.stringify(favorites)
                        );

                        renderFavorites();

                    }

                }
            );

            card.appendChild(heart);

            card.addEventListener(
                "click",
                function () {

                    showMovieDetails(
                        movie.imdbID
                    );

                }
            );

            movieContainer.appendChild(card);

        });

    } catch (error) {

        loading.style.display = "none";

        movieContainer.innerHTML =
            "<h2>Something went wrong</h2>";

    }

}

async function showMovieDetails(imdbID) {

    const response =
        await fetch(
            `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`
        );

    const movie = await response.json();

    movieDetails.innerHTML = `

        <div class="details-container">

            <img
                src="${movie.Poster}"
                alt="${movie.Title}"
            >

            <div class="details-text">

                <h2>${movie.Title}</h2>

                <p>
                    <strong>Year:</strong>
                    ${movie.Year}
                </p>

                <p>
                    <strong>Type:</strong>
                    ${movie.Type}
                </p>

                <p>
                    <strong>Runtime:</strong>
                    ${movie.Runtime}
                </p>

                <p>
                    <strong>Genre:</strong>
                    ${movie.Genre}
                </p>

                <p>
                    <strong>Director:</strong>
                    ${movie.Director}
                </p>

                <p>
                    <strong>Actors:</strong>
                    ${movie.Actors}
                </p>

                <p class="rating">
                    ⭐ IMDb Rating:
                    ${movie.imdbRating}
                </p>

                <p>
                    <strong>Language:</strong>
                    ${movie.Language}
                </p>

                <p>
                    <strong>Country:</strong>
                    ${movie.Country}
                </p>

                <p>
                    <strong>Plot:</strong>
                    ${movie.Plot}
                </p>

            </div>

        </div>

    `;

    movieModal.style.display = "flex";
}

searchBtn.addEventListener(
    "click",
    searchMovies
);

movieInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {
            searchMovies();
        }

    }
);

closeModal.addEventListener(
    "click",
    function () {

        movieModal.style.display = "none";

    }
);

window.addEventListener(
    "click",
    function (event) {

        if (event.target === movieModal) {

            movieModal.style.display =
                "none";

        }

    }
);

renderFavorites();