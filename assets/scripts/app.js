const startAddButton = document.querySelector("header button");
const addMovieModal = document.getElementById("add-modal");
const backdrop = document.getElementById("backdrop");
const startCancelButton = addMovieModal.querySelector(".btn--passive");
const startConfirmButton = addMovieModal.querySelector(".btn--success");
const movieInfo = document.querySelectorAll(".modal__content input");
const entrySection = document.getElementById("entry-text");
const movieList = document.getElementById("movie-list");
const deleteMovieModal = document.getElementById("delete-modal");


const movies = [];
let id = 0;

const updateUI = () => {
    if(movies.length === 0){
        entrySection.style.display = "block";
    } else {
        entrySection.style.display = "none";
    }
}

const toggleBackdrop = () => {
    backdrop.classList.toggle("visible");
}

const clearMovieInput = () => {
    for(const input of movieInfo){
        input.value = "";
    }
};

const confirmDeleteMovieBtnHandler = deleteId => {
    const deletedMovieIndex = movies.findIndex(movie => movie.id === deleteId);
    movies.splice(deletedMovieIndex, 1);
    movieList.children[deletedMovieIndex].remove();
    deleteMovieModal.classList.remove("visible");
    updateUI();
    closeMovieDeletionModal();
};

const closeMovieDeletionModal = () => {
    deleteMovieModal.classList.remove("visible");
    toggleBackdrop();
};


const deleteMovieHandler = deleteId => {
    deleteMovieModal.classList.add("visible");
    toggleBackdrop();
    const cancelDeletionButton = deleteMovieModal.querySelector(".btn--passive");
    let confirmDeletionButton = deleteMovieModal.querySelector(".btn--danger");

    confirmDeletionButton.replaceWith(confirmDeletionButton.cloneNode(true));
    confirmDeletionButton = deleteMovieModal.querySelector(".btn--danger");

    
    cancelDeletionButton.removeEventListener("click", closeMovieDeletionModal);

    cancelDeletionButton.addEventListener("click", closeMovieDeletionModal);
    confirmDeletionButton.addEventListener("click", confirmDeleteMovieBtnHandler.bind(null, deleteId));
    // deleteMovie(deleteId);
};

const renderNewMovieEl = (id, title, imageURL, rating) => {
    const newMovieEl = document.createElement("li");
    newMovieEl.className = "movie-element";
    newMovieEl.innerHTML = `
        <div class="movie-element__image">
            <img src="${imageURL}" alt="${title} movie's cover"/>
        </div>
        <div class="movie-element__info">
            <h2>${title}</h2>
            <p>${rating}/5 ★</p>
            <p>${id}</p>
        </div>
        `;
    movieList.appendChild(newMovieEl);
    newMovieEl.addEventListener("click", deleteMovieHandler.bind(null, id));
}


const showMovieModal = () => {
    addMovieModal.classList.add("visible");
    toggleBackdrop();
    clearMovieInput();
};

const closeMovieModal = () => {
    addMovieModal.classList.remove("visible");
    clearMovieInput();
}

const backdropClickHandler = () => {
  closeMovieModal();
  closeMovieDeletionModal();
};

const addMovieHandler = () => {
  const titleValue = movieInfo[0].value;
  const imageURLValue = movieInfo[1].value;
  const ratingValue = movieInfo[2].value;

  if (
    titleValue.trim() === "" ||
    imageURLValue.trim() === "" ||
    ratingValue.trim() === "" ||
    +ratingValue < 1 || +ratingValue > 5
  ){
    alert("Please enter valid values (rating between 1 and 5)");
    return;
  } 
   const addedMovie = {
        id: id,
        title: titleValue,
        imageURL: imageURLValue,
        rating: ratingValue,
    };
    movies.push(addedMovie);
    console.log(movies);
    closeMovieModal();
    clearMovieInput();
    toggleBackdrop();
    updateUI();
    renderNewMovieEl(id, titleValue, imageURLValue, ratingValue);
    id++;
}

const cancelMovieHandler = () => {
    closeMovieModal();
    toggleBackdrop();
}


startAddButton.addEventListener("click", showMovieModal);
startCancelButton.addEventListener("click", cancelMovieHandler);
startConfirmButton.addEventListener("click", addMovieHandler);
backdrop.addEventListener("click", backdropClickHandler);

