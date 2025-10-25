const tabuleiro = document.querySelector(".tabuleiro");


const casas = ["cb","cp1","cb","cp1","cb","cp1","cb","cp1",
"cp1","cb","cp1","cb","cp1","cb","cp1","cb","cb","cp1","cb","cp1","cb","cp1","cb","cp1",
"cp","cb","cp","cb","cp","cb","cp","cb","cb","cp","cb","cp","cb","cp","cb","cp",
"cp2","cb","cp2","cb","cp2","cb","cp2","cb","cb","cp2","cb","cp2","cb","cp2","cb","cp2",
"cp2","cb","cp2","cb","cp2","cb","cp2","cb"];

casas.forEach(element => {
    const casa = document.createElement("div");
    tabuleiro.appendChild(casa);
    casa.textContent =element;

    if (casa.textContent === "cp1") {
        const pecaPreta = document.createElement("div");
        casa.appendChild(pecaPreta);
        pecaPreta.classList.add("pecaPreta")
        
    }
    
    if (casa.textContent === "cp2") {
        const pecaPreta = document.createElement("div");
        casa.appendChild(pecaPreta);
        pecaPreta.classList.add("pecaBranca")
        
    }

    if (casa.textContent === "cb") {

        casa.classList.add("cb");
        
    }else{   casa.classList.add("cp");}


});