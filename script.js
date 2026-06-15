const search = document.querySelector(".form-control");

search.addEventListener("keyup", () => {
console.log("Searching:", search.value);
});