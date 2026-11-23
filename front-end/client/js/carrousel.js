const slides = document.querySelectorAll('.slide'); // toutes les slides 
let index = 0;                                      // slide actuelle   

setInterval(() => {                                // répète toutes les 5000 ms  
    slides[index].classList.remove('active');      // cache l’actuelle    
    index = (index + 1) % slides.length;           // passe à la suivante (retour au début à la fin)   
    slides[index].classList.add('active');         // affiche la nouvelle   
}, 5000); 
  
 