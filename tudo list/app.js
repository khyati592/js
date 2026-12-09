let btn = document.querySelector("button");
let input = document.querySelector("input");
let ul = document.querySelector("ul");

btn.addEventListener("click", function() {
    let li = document.createElement("li");
    li.innerText = input.value;
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete");
    li.appendChild(deleteBtn);

    ul.appendChild(li);
    input.value = "";
});

//event delegation by event bubbling
ul.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete")|| event.target.nodeName=="BUTTON") {
        event.target.parentElement.remove();
    }
});

// not applied on dynamically created elements we will use event delegation 
// let delbtn = document.querySelectorAll(".delete");
// delbtn.forEach(function(btn) {
//     btn.addEventListener("click", function() {
//         btn.parentElement.remove();
//     });
// });
