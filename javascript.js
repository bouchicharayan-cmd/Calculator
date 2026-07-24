let count = 0;
let countlabel = document.getElementById("count");
function increment(){
    count++;
    countlabel.textContent = count;
}
function decrement(){
    count--;
    countlabel.textContent = count;
}
function saveEntry(){
 const entries = document.getElementById("entries");
 const emptyEntry = entries.querySelector(".empty");

 if (emptyEntry) {
     emptyEntry.remove();
 }

 entries.insertAdjacentHTML("beforeend", `<li>${count}</li>`);
 count = 0;
 countlabel.textContent = count; 
}
