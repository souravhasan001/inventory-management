const welcomeButton = document.getElementById("welcome-button");

const welcomeMessage = document.getElementById("welcome-message");

welcomeButton.addEventListener("click", function(){
    welcomeMessage.textContent= "Welcome, Admin! Your inventory dashboard is ready"
});

const appName = "InventoryPro";
let totalProducts = 120;
 totalProducts = 125;
 console.log(totalProducts);

 const totalProductsElement = document.getElementById("total-products");
 totalProductsElement.textContent=totalProducts;

 const addProductButton = document.getElementById("add-product-btn");
 addProductButton.addEventListener("click", function() {

    totalProducts++;

    totalProductsElement.textContent = totalProducts;

});