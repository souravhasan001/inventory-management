const openButton = document.getElementById("open-product-modal");

const productModal = document.getElementById("product-modal");

const closeButton = document.getElementById("close-product-modal");

openButton.addEventListener("click", function() {

    productModal.style.display = "flex";

    const productForm = productModal.querySelector(".product-form");

    productForm.classList.remove("popup-animate");

    void productForm.offsetWidth;

    productForm.classList.add("popup-animate");

});


closeButton.addEventListener("click", function() {

    productModal.style.display = "none";

});

console.log(closeButton);