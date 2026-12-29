// Comparsa graduale degli elementi durante lo scorrimento, comune a tutte le pagine.
// Gli elementi vengono nascosti solo da questo script: senza JavaScript restano visibili.
(function () {
  "use strict";

  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const INTERVALLO = 120; // millisecondi tra un elemento e il successivo
  const DURATA = 600;

  const elementi = document.querySelectorAll([
    ".hero > *",
    ".intestazione > *",
    "#destinazioni > *",
    "#blog > h2",
    ".post",
    ".chi > *",
    ".bio p",
    ".statistiche h2",
    ".tessere li",
    ".riquadro",
    "footer > *"
  ].join(","));

  const stile = document.createElement("style");
  stile.textContent = "@media screen { .da-rivelare { opacity: 0; } }";
  document.head.appendChild(stile);

  const osservatore = new IntersectionObserver(voci => {
    voci
      .filter(voce => voce.isIntersecting)
      // Ordine di lettura: dall'alto in basso, poi da sinistra a destra.
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top ||
                      a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((voce, i) => {
        const elemento = voce.target;
        osservatore.unobserve(elemento);
        elemento.classList.remove("da-rivelare");
        // "backwards" tiene l'elemento nascosto durante l'attesa e, a fine corsa,
        // non lascia trasformazioni che bloccherebbero gli effetti hover.
        elemento.animate([
          { opacity: 0, transform: "translateY(20px)" },
          { opacity: 1, transform: "translateY(0)" }
        ], { duration: DURATA, delay: i * INTERVALLO, easing: "ease-out", fill: "backwards" });
      });
  }, { rootMargin: "0px 0px -30px 0px" });

  elementi.forEach(elemento => {
    elemento.classList.add("da-rivelare");
    osservatore.observe(elemento);
  });
})();
