console.log('im here!')

let Books = [];
let getLibrary = document.querySelector('.bookSection');

console.log(getLibrary);

// if library is empty tells user to add book
function CheckLibrary(){
    if(getLibrary.innerHTML == ''){
        document.querySelector(".bookSection").innerHTML += 'add some content!';
    }
}
// book constructor
function Book(name, desc, hasread, bookid){
    this.name = name;
    this.desc = desc;
    this.hasread = false;
    this.bookid = bookid;
}

const firstBook = new Book('Wheel of Time', 'A Thrilling series of all ages!', true, '1');

function AddBook(){
    
}

CheckLibrary();
