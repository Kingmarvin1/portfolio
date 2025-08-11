document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".md\\:hidden");
  const mobileMenu = document.createElement("div");
  mobileMenu.className =
    "mobile-menu fixed top-[60px] left-0 w-full bg-primary transform -translate-x-full transition-transform duration-300 ease-in-out z-50";

  // Clone navigation links for mobile menu
  const navLinks = document.querySelector(".md\\:flex").cloneNode(true);
  navLinks.className = "flex flex-col items-center py-4 space-y-4";

  // Update link colors for better visibility on gradient
  navLinks.querySelectorAll("a").forEach((link) => {
    link.className =
      "text-white hover:text-primary transition-colors font-semibold";
  });
  mobileMenu.appendChild(navLinks);
  document.body.appendChild(mobileMenu);

  let isOpen = false;

  hamburger.addEventListener("click", function () {
    isOpen = !isOpen;

    // Toggle hamburger animation
    const spans = this.querySelectorAll("span");
    spans.forEach((span, index) => {
      if (isOpen) {
        if (index === 0)
          span.style.transform = "rotate(45deg) translate(5px, 5px)";
        if (index === 1) span.style.opacity = "0";
        if (index === 2)
          span.style.transform = "rotate(-45deg) translate(5px, -5px)";
      } else {
        span.style.transform = "none";
        span.style.opacity = "1";
      }
    });

    // Toggle mobile menu
    mobileMenu.style.transform = isOpen ? "translateX(0)" : "translateX(-100%)";
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (e) {
    if (
      isOpen &&
      !hamburger.contains(e.target) &&
      !mobileMenu.contains(e.target)
    ) {
      isOpen = false;
      mobileMenu.style.transform = "translateX(-100%)";

      // Reset hamburger
      const spans = hamburger.querySelectorAll("span");
      spans.forEach((span) => {
        span.style.transform = "none";
        span.style.opacity = "1";
      });
    }
  });

  // Close menu when clicking a link
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      isOpen = false;
      mobileMenu.style.transform = "translateX(-100%)";

      // Reset hamburger
      const spans = hamburger.querySelectorAll("span");
      spans.forEach((span) => {
        span.style.transform = "none";
        span.style.opacity = "1";
      });
    });
  });
    function sendToWhatsApp(event) {
            event.preventDefault();
            var name = document.getElementById('name').value.trim();
            var email = document.getElementById('email').value.trim();
            var message = document.getElementById('message').value.trim();
            var phoneNumber = '2349032487419'; // WhatsApp number without '+'
            var text = encodeURIComponent(
                'Name: ' + name + '\nEmail: ' + email + '\nMessage: ' + message
            );
            var url = 'https://wa.me/' + phoneNumber + '?text=' + text;
            window.open(url, '_blank');
        }
});
