async function loadBooks() {
  // TODO 13: fetch("/books") and convert to JSON
  const res = await fetch("/books");
  const books = await res.json();
  // TODO 14: render books into #book-list
  const list = document.getElementById("book-list");
  list.innerHTML = "";

  books.forEach(book => {
    const div = document.createElement("div");
    div.textContent = `${book.bookNo}. ${book.bookName}`;
    list.appendChild(div);
  });
}

async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();

  const list = document.getElementById("book-list");
  list.innerHTML = "";

  books.forEach(book => {
    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.alignItems = "center";
    row.style.gap = "10px";

    const text = document.createElement("span");
    text.textContent = `${book.bookNo}. ${book.bookName}`;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.onclick = async () => {
      await fetch(`/books/delete/${book.bookNo}`, {
        method: "POST",
      });
      loadBooks(); // refresh list
    };

    row.appendChild(text);
    row.appendChild(btn);
    list.appendChild(row);
  });
}

let allBooks = [];

async function loadBooks() {
  const res = await fetch("/books");
  allBooks = await res.json();
  renderBooks(allBooks);
}

function renderBooks(books) {
  const list = document.getElementById("book-list");
  list.innerHTML = "";

  books.forEach(book => {
    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.justifyContent = "space-between"; // ⬅ push button to right
    row.style.alignItems = "center";
    row.style.padding = "6px 0";

    const text = document.createElement("span");
    text.textContent = `${book.bookNo}. ${book.bookName}`;

    const btn = document.createElement("button");
    btn.textContent = "❌";
    btn.style.border = "none";        // ⬅ remove border
    btn.style.background = "none";    // ⬅ remove background
    btn.style.cursor = "pointer";
    btn.style.fontSize = "16px";

    btn.onclick = async () => {
      await fetch(`/books/delete/${book.bookNo}`, { method: "POST" });
      loadBooks();
    };

    row.appendChild(text);
    row.appendChild(btn);
    list.appendChild(row);
  });
}

window.addEventListener("DOMContentLoaded", () => {
  loadBooks();

  //AUTO SEARCH (LIVE)
  document.getElementById("searchInput").addEventListener("input", e => {
    const keyword = e.target.value.trim().toLowerCase();

    if (!keyword) {
      renderBooks(allBooks);
      return;
    }

    const filtered = allBooks.filter(book =>
      book.bookName.toLowerCase().includes(keyword)
    );

    renderBooks(filtered);
  });
});
