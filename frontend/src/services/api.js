const API_KEY= "xxxx-xxxx-xxxx-xxxxxxxx-xxxx-xxxx";
const BASE_URL = "https://api.themoviedb.org/3";
const BOOK_URL = "http://openlibrary.org/search.json?title=";


export const getPopularMovies = async () => {
    const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}`

    );
    const data = await response.json()
    return data.results
};

export const searchMovies = async (query) => {
    const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );
    const data = await response.json()
    return data.results
};
