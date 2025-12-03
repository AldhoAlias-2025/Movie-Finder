//this code will only work if you provide your API key 
const APILINK = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key= ';//insert the api key from themoviedb site here , after api_key= 
const IMGPATH = 'https://image.tmdb.org/t/p/w1280';  //here w1280 representes the width of the image 
const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?&api_key=    &query=";//here insert api key between api_key= and &query


const section = document.getElementById("section");
const form = document.getElementById("form");
const search = document.getElementById("q");

let pageNumber = 1;
let searchItemStorage = '';

returnMovies(APILINK);
function returnMovies(url, page = 1) {
    const fetchUrl = `${url}&page=${page}`;
    fetch(fetchUrl).then(res => res.json()).then(function (data) {
        console.log(data.results);
        data.results.forEach(element => {
            const div_colum = document.createElement('div');
            const div_card = document.createElement('div');
            // const center = document.createElement('center');//center html element is depricated
            const image = document.createElement('img');
            const title = document.createElement('h3');
            const div_row = document.createElement('div');


            div_colum.setAttribute('class', 'colum');
            div_card.setAttribute('class', 'card');
            div_row.setAttribute('class', 'row');
            image.setAttribute('class', 'thumbnail');
            image.setAttribute('id', 'image');
            title.setAttribute('id', 'title');

            // center.appendChild(image);
            div_card.appendChild(image);
            div_card.appendChild(title);
            div_colum.appendChild(div_card);
            div_row.appendChild(div_colum);
            section.appendChild(div_row);

            title.innerHTML = `${element.title}`;
            image.src = IMGPATH + element.poster_path;



        });
    });
}


form.addEventListener("submit", (e) => {
    e.preventDefault();
    section.innerHTML = '';//this is to clear existing movies

    var searchItem = search.value;

    if (searchItem) {
        searchItemStorage = searchItem;//we have to store the search result because the form/website/searchItem does not retains it and we have to store it in a global variable
        pageNumber = 1;
        returnMovies(SEARCHAPI + searchItem, pageNumber);
        search.value = "";
    }

});

const nextBtn = document.getElementById("nextPageButton");
const prevBtn = document.getElementById("prevPageButton");

nextBtn.addEventListener("click", (e) => {
    e.preventDefault();
    pageNumber++;
    section.innerHTML = ''; // Clear the screen before loading new page

    if (searchItemStorage) {// this thing Checks if we are in a search or general home page view
        returnMovies(SEARCHAPI + searchItemStorage, pageNumber);
    } else {
        returnMovies(APILINK, pageNumber);
    }
});

prevBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (pageNumber > 1) { //this Prevents going to page 0 or less
        pageNumber--;
        section.innerHTML = '';

        if (searchItemStorage) {
            returnMovies(SEARCHAPI + searchItemStorage, pageNumber);
        } else {
            returnMovies(APILINK, pageNumber);
        }
    }
});




