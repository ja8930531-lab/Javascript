const button = document.querySelector("button");
const input = document.getElementById("toggler");



function passwordToggler() {

    if (input.type === "password") {
        input.type = "text"
    } else {
        input.type = "password"
    }

}

button.addEventListener("click", passwordToggler)