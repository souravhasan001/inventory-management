const openButton = document.getElementById("open-product-modal");

const productModal = document.getElementById("product-modal");

const closeButton = document.getElementById("close-product-modal");

const cancelButton = document.getElementById("cancel-product-modal");


// Reusable closing function
function closeProductModal() {

    const productForm = productModal.querySelector(".product-form");

    // Remove the opening animation class
    productForm.classList.remove("popup-animate");

    // Add the closing animation class
    productForm.classList.add("popup-closing");

    // Wait for the closing animation to finish
    productForm.addEventListener("animationend", function(event) {

        if (event.animationName === "popupClose") {

            productModal.style.display = "none";

            // Reset the closing animation
            productForm.classList.remove("popup-closing");

        }

    }, { once: true });

}


// Open modal
openButton.addEventListener("click", function() {

    productModal.style.display = "flex";

    const productForm = productModal.querySelector(".product-form");

    // Remove previous animation classes
    productForm.classList.remove("popup-closing");
    productForm.classList.remove("popup-animate");

    // Restart the opening animation
    void productForm.offsetWidth;

    productForm.classList.add("popup-animate");

});


// Close modal using X button
closeButton.addEventListener("click", function() {

    closeProductModal();

});


// Close modal using Cancel button
cancelButton.addEventListener("click", function() {

    closeProductModal();

});
