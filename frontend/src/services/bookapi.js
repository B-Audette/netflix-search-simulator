const BOOK_URL = "http://openlibrary.org/search.json?title=";




export const getBooksBySearch = async (searchTerm) => {
    const response = await fetch(
        `${BOOK_URL}${searchTerm}`)
        const data = await response.json();
        const {docs} = data;
};