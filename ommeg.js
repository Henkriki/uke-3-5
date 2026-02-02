

function openModal() {
    
    let params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
};

   

   //åpner Modal etter jeg klikker send knapp
  modal.classList.add("open");
  //sletter alt som er i tekstboksen etter trykker send knapp
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("subject").value = "";
  document.getElementById("message").value = "";

}


//den lukker modal popupen når du trykker close
const closeBtn = document.getElementById("closeModal");
    closeBtn.addEventListener("click", () => {
  modal.classList.remove("open");
});
