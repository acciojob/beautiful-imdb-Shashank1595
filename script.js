//your code here

// Movie Details
const movie = {
    title: "Interstellar (2014)",
    rating: "8.7/10",
    year: "2014",
    duration: "2h 49m",
    genre: "Sci-Fi / Adventure"
};

// Display movie information
document.querySelector(".movieContainer h2").textContent = movie.title;

const movieInfo = document.querySelector(".movieInfo");

movieInfo.innerHTML = `
    <span>⭐ ${movie.rating}</span>
    <span>${movie.year}</span>
    <span>${movie.duration}</span>
    <span>${movie.genre}</span>
`;

// Poster hover effect
const poster = document.querySelector(".moviePic");

poster.addEventListener("click", function () {
    alert("You selected " + movie.title);
});
