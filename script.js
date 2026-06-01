const search = document.getElementById("search");

search.addEventListener("keyup", function(){

    let filter = search.value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(product => {

        let name = product.querySelector("h3").textContent.toLowerCase();

        if(name.includes(filter)){
            product.style.display = "block";
        }
        else{
            product.style.display = "none";
        }

    });

});

const buttons = document.querySelectorAll(".product button");

buttons.forEach(button => {

    button.addEventListener("click", () => {
        alert("Product Added To Cart");
    });

});