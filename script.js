const formulaire = document.querySelector(".formulaire-contact");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = formulaire.querySelector('input[type="text"]').value;
  const email = formulaire.querySelector('input[type="email"]').value;
  const prestation = formulaire.querySelector("select").value;
  const message = formulaire.querySelector("textarea").value;

  const numeroWhatsApp = "50942738048";

  const texte =
    "Bonjour Jasminarah Beauty !\n" +
    "Nom : " + nom + "\n" +
    "Email : " + email + "\n" +
    "Prestation : " + prestation + "\n" +
    "Message / Date : " + message;

  const url = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(texte);

  window.open(url, "_blank");
  formulaire.reset();
});