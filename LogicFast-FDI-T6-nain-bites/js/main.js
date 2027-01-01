// Select filter buttons and menu cards
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

// Add click event to each filter button
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.category;

        menuCards.forEach(card => {
            const cardCategory = card.dataset.category;

            if (selectedCategory === "all" || selectedCategory === cardCategory) {
                // Show all cards
                card.style.display = ""; 
            }
            else {
                // Hide all cards
                card.style.display = "none"; 
            }
        });

        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove("active")); 

        // Add active class to the clicked button
        button.classList.add("active"); 

    });

});