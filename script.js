function mostrarMensaje(){

    alert("Bienvenido a mi Portafolio de Inteligencia Artificial Educativa");

}

/* BOTON VOLVER ARRIBA */

const btnTop = document.createElement("button");

btnTop.id = "btnTop";
btnTop.innerHTML = "↑";

document.body.appendChild(btnTop);

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 300){

        btnTop.style.display = "block";

    }else{

        btnTop.style.display = "none";

    }

});

btnTop.addEventListener("click", ()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});