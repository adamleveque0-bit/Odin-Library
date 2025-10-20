console.log('im here!')

let Books = [];
let getLibrary = document.querySelector('.bookSection');
let getForm = document.querySelector('form');
let getSubmit = document.querySelector('button');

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

    let Dater = document.querySelectorAll('form input');
    let checkedText;
    if(Dater[2].checked == true){
        checkedText = "Has Read";
    }else{
        checkedText = "Has Not Read";
    }

    getLibrary.innerHTML += `<div class="book"> <p class="name">${Dater[0].value}</p> <p class="desc">${Dater[1].value}</p> <p class="hasread">${checkedText}</p> </div>`;

}
//AddBook();

getSubmit.addEventListener('click', ()=>{
    AddBook();
})

CheckLibrary();
