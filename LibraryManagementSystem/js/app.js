import { HashTable } from "./HashTable.js";
import { mergeSort } from "./mergeSort.js";
import { measureExecution } from "./timer.js";

const library = new HashTable(17);
const $ = id => document.getElementById(id);

function showMessage(id, text, type = "") {
  const element = $(id);
  element.textContent = text;
  element.className = `message ${type}`;
}

function updateTimer(operation, milliseconds) {
  $("lastTime").textContent = `${milliseconds} ms`;
  $("operationName").textContent = operation;
  $("operationTime").textContent = `${milliseconds} ms`;
  $("bookCount").textContent = library.count;
}

function runTimed(operation, callback) {
  const measured = measureExecution(callback);
  updateTimer(operation, measured.milliseconds);
  return measured;
}

function validIsbn(isbn) {
  return /^[A-Za-z0-9-]{3,30}$/.test(isbn.trim());
}

function renderRows(books) {
  const tbody = $("bookRows");
  tbody.replaceChildren();

  if (books.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.textContent = "No books in the library.";
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }

  books.forEach(book => {
    const row = document.createElement("tr");
    [book.isbn, book.title, book.author, book.year || "—", book.category || "—"]
      .forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
    tbody.appendChild(row);
  });
}

function showCurrentBooks() {
  renderRows(library.getAllBooks());
  $("bookCount").textContent = library.count;
}

$("addBtn").addEventListener("click", () => {
  const book = {
    isbn: $("isbn").value.trim(),
    title: $("title").value.trim(),
    author: $("author").value.trim(),
    year: $("year").value.trim(),
    category: $("category").value.trim()
  };

  if (!validIsbn(book.isbn) || !book.title || !book.author) {
    showMessage("addMessage", "Enter a valid ISBN (3–30 letters/numbers/hyphens), title and author.", "error");
    return;
  }

  const { result, milliseconds } = runTimed(
    "Hash Table – Insert",
    () => library.insert(book)
  );

  showMessage(
    "addMessage",
    `${result.updated ? "Book record updated" : "Book added"} at bucket ${result.index}. Time: ${milliseconds} ms.`,
    "success"
  );
  showCurrentBooks();
  ["isbn", "title", "author", "year", "category"].forEach(id => $(id).value = "");
});

$("searchBtn").addEventListener("click", () => {
  const isbn = $("lookupIsbn").value.trim();
  if (!validIsbn(isbn)) {
    showMessage("lookupMessage", "Enter a valid ISBN first.", "error");
    return;
  }

  const { result, milliseconds } = runTimed(
    "Hash Table – Search",
    () => library.search(isbn)
  );

  if (result.book) {
    const book = result.book;
    showMessage(
      "lookupMessage",
      `Found in bucket ${result.index}: ${book.title} by ${book.author} (${book.year || "Year not given"}). Search time: ${milliseconds} ms.`,
      "success"
    );
  } else {
    showMessage("lookupMessage", `No book found for ISBN ${isbn}. Search time: ${milliseconds} ms.`, "error");
  }
});

$("deleteBtn").addEventListener("click", () => {
  const isbn = $("lookupIsbn").value.trim();
  if (!validIsbn(isbn)) {
    showMessage("lookupMessage", "Enter a valid ISBN first.", "error");
    return;
  }

  const { result, milliseconds } = runTimed(
    "Hash Table – Delete",
    () => library.delete(isbn)
  );

  showMessage(
    "lookupMessage",
    result.deleted
      ? `Book deleted from bucket ${result.index}. Time: ${milliseconds} ms.`
      : `ISBN not found. Time: ${milliseconds} ms.`,
    result.deleted ? "success" : "error"
  );
  showCurrentBooks();
});

$("sortBtn").addEventListener("click", () => {
  const { result: sortedBooks, milliseconds } = runTimed(
    "Merge Sort – Alphabetical display",
    () => mergeSort(library.getAllBooks())
  );

  renderRows(sortedBooks);
  showMessage(
    "sortMessage",
    `Merge Sort completed for ${sortedBooks.length} book(s) in ${milliseconds} ms.`,
    "success"
  );
});

$("showBtn").addEventListener("click", () => {
  showCurrentBooks();
  showMessage("sortMessage", "Showing records from the Hash Table. No sorting was performed.");
});

$("sampleBtn").addEventListener("click", () => {
  const samples = [
    { isbn: "978101", title: "Python Basics", author: "John Smith", year: "2025", category: "Programming" },
    { isbn: "978102", title: "Data Structures", author: "Mark Allen", year: "2024", category: "Computer Science" },
    { isbn: "978103", title: "Java Programming", author: "Robert Lee", year: "2023", category: "Programming" },
    { isbn: "978104", title: "Database Systems", author: "R. Kumar", year: "2022", category: "Database" }
  ];

  const { milliseconds } = runTimed(
    "Hash Table – Insert sample records",
    () => samples.forEach(book => library.insert(book))
  );

  showMessage("addMessage", `4 sample books loaded. Total: ${library.count}. Time: ${milliseconds} ms.`, "success");
  showCurrentBooks();
});

$("capacity").textContent = library.size;
