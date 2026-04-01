const form = document.querySelector("form");
const input = document.getElementById("formText");



function formSubmit(e) {
    e.preventDefault();
    if (input.value === "") {
        alert("Your textbox is empty!")
    }

}

form.addEventListener("submit", formSubmit)
