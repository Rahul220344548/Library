
const myLibray = [];

function Book(title, author, numberOfPages, hasReadBook) {
    this.title = title;
    this.author = author;
    this.numberOfPages = numberOfPages;
    this.hasReadBook = hasReadBook;
    
}

// prototype info()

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

const container = document.querySelector('#card-container');

const sampleCards = [{
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    pages: "250",
}, {
    title: "Atomic Habits",
    author: "James Clear",
    pages: "325"
  }];
sampleCards.forEach((result) => {

  const card = document.createElement("div");
  card.classList = "card-body";

 
  const content = `
    <div class="card">
        <div class="card-header">
            <div class="card-header-content">
                <img src="asset/book-open-blank-variant-outline.svg" alt="Book icon" class="card-icon">
                <h3 class="card-title">${result.title}</h3>
                <p>${result.author}</p>
            </div>
        </div>
        <div class="card-body">
            <div class="card-details">
                
                <img src="asset/pages.svg" alt="Book icon" class="card-pages-icon">
                <h4>${result.pages} pages</h4>
                
                <div class="card-status">
                    <h4>Read</h4>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn">Change Status</button>
                <a class="card-remove">Remove book</a>
            </div>
        </div>
    </div>
    `;

  container.innerHTML += content;
});
         

const reset = document.querySelector('#reset');
reset.addEventListener("click", function (e) {
    const currInput = document.querySelector("#display");
    currInput.textContent = ""
});