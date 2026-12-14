const myLibrary = [];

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

addBookToLibrary("harry potter", "jk rowling", 423, true);
addBookToLibrary("game of thrones", "george rr martin", 633, true);
addBookToLibrary("the god delusion", "richard dawkins", 459, false);
console.log(myLibrary)