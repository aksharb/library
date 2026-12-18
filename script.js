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

    addBookToLibrary(titleInput.value, authorInput.value, pagesInput.value, readInput.checked);
    displayBooks();
    popupForm.close();
    bookForm.reset();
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
        box.classList.add("card");
        box.dataset.id = item.id;
        const bookTitle = document.createElement("h2");
        const bookAuthor = document.createElement("div");
        const bookPages = document.createElement("div");
        const readStatus = document.createElement("div");
        const removeBtn = document.createElement("button");

        removeBtn.addEventListener("click", () => {
            const idToFind = box.dataset.id;
            const pos = myLibrary.findIndex((libraryItem) => libraryItem.id === idToFind);
            myLibrary.splice(pos,1);
            displayBooks();
        });

        removeBtn.textContent = "Remove";
        removeBtn.classList.add("removeBtn");


        const toggleBtn = document.createElement("button");
        toggleBtn.textContent = "Toggle read";
        toggleBtn.classList.add("toggleBtn");

        toggleBtn.addEventListener("click", () => {
            const book = myLibrary.find((libraryItem) => libraryItem.id === box.dataset.id);
            book.toggleRead();
            displayBooks();
        });

        bookTitle.textContent = item.title;
        bookAuthor.textContent = item.author;
        bookPages.textContent = item.pages;
        readStatus.textContent = item.read ? "Read" : "Unread";
        box.appendChild(bookTitle);
        box.appendChild(bookAuthor);
        box.appendChild(bookPages);
        box.appendChild(readStatus);
        box.appendChild(removeBtn);
        box.appendChild(toggleBtn);
        books.appendChild(box);
    }
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
};