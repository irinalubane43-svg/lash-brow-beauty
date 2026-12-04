function showWelcomeMessage() {
    alert("Thank you for visiting Lash & Brow Beauty!");
}

function openImage(imageSource, imageDescription) {
    const modal = document.getElementById("image-modal");
    const modalImage = document.getElementById("modal-image");

    modalImage.src = imageSource;
    modalImage.alt = imageDescription;
    modal.classList.add("active");
}

function closeImage() {
    document.getElementById("image-modal").classList.remove("active");
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeImage();
    }
});

function showAppointmentConfirmation() {
    alert("Thank you! Your appointment request is ready to send.");
}


// Service Price Calculator - Multiple Services

const serviceCheckboxes = document.querySelectorAll(
    'input[name="services"]'
);

const estimatedPrice = document.getElementById("estimated-price");

function calculateTotal() {
    let total = 0;

    serviceCheckboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            total += Number(checkbox.dataset.price);
        }
    });

    estimatedPrice.textContent = "$" + total.toFixed(2);
}

serviceCheckboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", calculateTotal);
});

calculateTotal();

 // Customer Review Slider

const reviews = [
  {
    name: "Jessica M",
    service: "Eyelash Extensions",
    text: "I absolutely love my lashes! They look beautiful and natural."
  },
  {
    name: "Brittany L",
    service: "Keratin Lash Lift",
    text: "My lashes look amazing! I love the results."
  },
  {
    name: "Mandy G",
    service: "Brow Lamination",
    text: "My eyebrows look beautiful. Such a wonderful experience!"
  }
];

let currentReview = 0;

function showReview() {
  document.getElementById("review-text").textContent =
    reviews[currentReview].text;

  document.getElementById("review-name").textContent =
    reviews[currentReview].name;

  document.getElementById("review-service").textContent =
    reviews[currentReview].service;

  document.getElementById("review-counter").textContent =
    (currentReview + 1) + " / " + reviews.length;
}

const nextReviewButton = document.getElementById("next-review");
const prevReviewButton = document.getElementById("prev-review");

if (nextReviewButton && prevReviewButton) {
  nextReviewButton.addEventListener("click", function() {
    currentReview = (currentReview + 1) % reviews.length;
    showReview();
  });

  prevReviewButton.addEventListener("click", function() {
    currentReview =
      (currentReview - 1 + reviews.length) % reviews.length;
    showReview();
  });
}
