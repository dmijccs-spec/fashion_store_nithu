$(function () {
  // Live product search on the Shop page
  $("#productSearch").on("input", function () {
    const term = $(this).val().toLowerCase().trim();
    let visible = 0;
    $(".product-item").each(function () {
      const matches = $(this).data("name").toLowerCase().includes(term);
      $(this).toggle(matches);
      if (matches) visible++;
    });
    $("#noResults").toggleClass("d-none", visible !== 0);
  });

  // Demo shopping bag feedback (connect to a cart/backend for real checkout)
  $(".add-cart").on("click", function () {
    const button = $(this);
    button.text("Added ✓").addClass("btn-dark").removeClass("btn-outline-dark");
    setTimeout(() => button.text("Add to bag").removeClass("btn-dark").addClass("btn-outline-dark"), 1300);
  });

  // Contact form front-end validation/demo response; no message is sent to a server
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    $("#formMessage").text("Thanks! Your form is validated. Connect this form to a backend to send messages.");
    this.reset();
  });
});