# Library Management System – Hash Table Approach

## Project modules
- `index.html` – application page and user interface.
- `css/style.css` – styling and responsive layout.
- `js/HashTable.js` – hash function, insertion, search, deletion and Separate Chaining.
- `js/mergeSort.js` – Merge Sort for alphabetical display by book title.
- `js/timer.js` – high-resolution execution-time measurement using `performance.now()`.
- `js/app.js` – connects the interface to the algorithms.

## How to run in VS Code
1. Extract `LibraryManagementSystem.zip`.
2. Open the extracted `LibraryManagementSystem` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Use **Load sample books** to add four sample records, then test Search, Delete and Sort.

Important: Run through Live Server (or another local HTTP server) because the JavaScript files use ES module imports. Do not open `index.html` directly with a `file://` URL.

## Algorithm notes
- ISBN is the hash-table key.
- Collision handling uses Separate Chaining.
- Average insertion/search/deletion: O(1); worst case: O(n).
- Merge Sort alphabetical display: O(n log n) time and O(n) auxiliary space.
- Timer measures the synchronous algorithm callback. Very small operations may display 0.0000 ms depending on browser timer precision and machine speed.
- Data is held in browser memory and resets when the page is refreshed; this is a demonstration project, not persistent database storage.
