
const myLibray = [];

function Book(title, author, numberOfPages, hasReadBook) {
    this.title = title;
    this.author = author;
    this.numberOfPages = numberOfPages;
    this.hasReadBook = hasReadBook;
    
}

function addBookToLibrary() {
    let book1 = {
        title: "The Hobbit",
        author: "JK Rowling",
        pages: 295,
        hasReadBook: false
    };
    myLibray.push(book1);
    return myLibray;
}

addBookToLibrary();

const addBtn = document.querySelector('#addBtn');

addBtn.addEventListener("click", () => {
    const currInput = document.querySelector("#display");
    for (let book of myLibray) {
        if (currInput) {
            currInput.textContent = book.title
                + " "
                + book.author
                + " "
                + book.pages
                + " "
                + book.hasReadBook;
        }
    }
});


const reset = document.querySelector('#reset');
reset.addEventListener("click", function (e) {
    const currInput = document.querySelector("#display");
    currInput.textContent = ""
});