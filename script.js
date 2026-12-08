const library = [];
const display = document.querySelector(#resource);


function book(title, author, pages, status ){
    if (!new.target) {
        throw new Error ("Use new keyword to contrust object");
    }
    this.id = crypto.randomUUID();
    this.title=title;
    this.author= author;
    this.pages = pages;
    this.status = status;

    this.info = ()=> {
        
        return `${title} written by ${author} has ${pages}`;
    }
}


const Book1 = new book ("The Prince", "Nicola Machieve", 400, false, "images/_.jpeg" );
   myLibrary.push(Book1);
   displayMylibrary();

function displayMylibrary() {
    display.innerHTML = '';

    for(const book of myLibrary) {

        const card = document.createElement('div'); 
        const name = document.createElement('h5');
        const authored = document.createElement('h7'); 
        const Pages = document.createElement('p'); 
        const checkbox = document.createElement('input'); 
        const image = document.createElement('img');
        const text = document.createElement('p'); 
        const checker = document.createElement('div'); 
        
        
    }
}
