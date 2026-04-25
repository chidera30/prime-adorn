 const phoneNumber = "2349126461445";

  document.querySelectorAll(".order-btn").forEach(button => {
    button.addEventListener("click", () => {

      const name = button.getAttribute("data-name");
      const price = button.getAttribute("data-price");
      const image = button.getAttribute("data-image");

      const message = `Hello, I want to order ${name}. Price: ${price}. Image: ${image}`;
      
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

      window.open(url, "_blank");
    });
  });