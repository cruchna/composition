 
    const bouton = document.getElementById("mon-bouton");
    const message = document.getElementById("message");

    
    bouton.addEventListener("click", function() {
      message.textContent = "Bonjour le monde";
    });