let books = document.querySelector(".books")
const myLibrary = [];
let addButton = document.querySelector("#addBtn");
let popupForm = document.querySelector("#popup");
let cancelBtn = document.querySelector("#cancelBtn");
let bookForm = document.querySelector("#bookForm");
const titleInput = document.querySelector("#title");
const authorInput = document.querySelector("#author");
const pagesInput = document.querySelector("#pages");
const readInput = document.querySelector("#read");
addButton.addEventListener("click", () => {
    popupForm.showModal();
});

cancelBtn.addEventListener("click", () => {
    popupForm.close();
    bookForm.reset();
});

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(titleInput.value);
    console.log(authorInput.value);
    console.log(pagesInput.value);
    console.log(readInput.checked);

    addBookToLibrary(titleInput.value, authorInput.value, pagesInput.value, readInput.checked);
});

function Book(title, author, pages, read) {
    if(!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    //take params, create a book then store it in the array
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

function displayBooks() {
    books.textContent = "";
    for (const item of myLibrary) {
        const box = document.createElement("div");
        const bookTitle = document.createElement("h2");
        const bookAuthor = document.createElement("div");
        const bookPages = document.createElement("div");
        const readStatus = document.createElement("div");
        bookTitle.textContent = item.title;
        bookAuthor.textContent = item.author;
        bookPages.textContent = item.pages;
        readStatus.textContent = item.read ? "Read" : "Unread";
        box.appendChild(bookTitle);
        box.appendChild(bookAuthor);
        box.appendChild(bookPages);
        box.appendChild(readStatus);
        books.appendChild(box);
    }
}

console.log(myLibrary);