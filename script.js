const myLibrary = [];

function Book(id, title, author, pages, status) {
    if(!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = id;
    this.title = title;
    this.author = author;
    this.status = status;
}

function addBookToLibrary() {
    //take params, create a book then store it in the array
}