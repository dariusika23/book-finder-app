// Select DOM elements
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsContainer = document.getElementById('resultsContainer');

// Function to fetch books from Open Library API
/**
 * Fetches a list of books based on a search query from the Open Library API.
 *
 * @async
 * @function fetchBooks
 * @param {string} query - The search query string to find books.
 * @returns {Promise<Array<Object>>} A promise that resolves to an array of book objects.
 * Each book object contains the following properties:
 *   - {string} title: The title of the book.
 *   - {string} author: The author(s) of the book, or 'Unknown Author' if not available.
 *   - {string} coverImage: The URL of the book's cover image, or a placeholder image if not available.
 * @throws {Error} Throws an error if the network response is not ok or if there is an issue with the fetch operation.
 */
async function fetchBooks(query) {
    const apiUrl = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data.docs.map(book => ({
            title: book.title,
            author: book.author_name ? book.author_name.join(', ') : 'Unknown Author',
            coverImage: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : 'https://via.placeholder.com/150'
        }));
        } catch (error) {
        console.error('Error fetching books:', error);
        return [];
        }
    }