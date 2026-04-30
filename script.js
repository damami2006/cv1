const btnPlusProfil = document.getElementById("btnPlusProfil");
const profileText = document.getElementById("profileText");

const texteSupp =
  " J'ai une envie constante d'apprendre de nouvelles technologies " +
  "et je suis à l'aise avec le travail en équipe ainsi qu'avec la résolution de problèmes. ";

let profilEtendu = false;

if (btnPlusProfil && profileText) {
  btnPlusProfil.addEventListener("click", function () {
    if (profilEtendu) {
      profileText.textContent = profileText.textContent.replace(texteSupp, "");
      btnPlusProfil.textContent = "Afficher plus de détails";
      profilEtendu = false;
    } else {
      profileText.textContent += texteSupp;
      btnPlusProfil.textContent = "Afficher moins";
      profilEtendu = true;
    }
  });
}
const btnPrint = document.getElementById("btnPrint");

if (btnPrint) {
  btnPrint.addEventListener("click", function () {
    window.print();
  });
}

