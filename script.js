(function () {
  "use strict";

  // TODO: remplacer par le vrai numéro CCSS Electronic
  var WHATSAPP_NUMBER = "221770000000";

  var DEFAULT_MESSAGE = "Bonjour, je souhaite avoir des informations sur un produit CCSS Electronic.";

  function buildWhatsAppLink(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  function buildProductMessage(productName) {
    return "Bonjour, je suis intéressé(e) par : " + productName + " - quel est le prix ?";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var stickyLink = document.getElementById("sticky-whatsapp-cta");
    var productCards = document.querySelectorAll(".product-card[data-product-name]");

    if (!stickyLink || !("IntersectionObserver" in window)) {
      return;
    }

    var visibleCards = new Set();

    function updateStickyCta() {
      if (visibleCards.size === 0) {
        stickyLink.href = buildWhatsAppLink(DEFAULT_MESSAGE);
        return;
      }

      var firstVisible = productCards[
        Array.prototype.findIndex.call(productCards, function (card) {
          return visibleCards.has(card);
        })
      ];

      var productName = firstVisible.dataset.productName;
      stickyLink.href = buildWhatsAppLink(buildProductMessage(productName));
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleCards.add(entry.target);
          } else {
            visibleCards.delete(entry.target);
          }
        });
        updateStickyCta();
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    productCards.forEach(function (card) {
      observer.observe(card);
    });
  });
})();
