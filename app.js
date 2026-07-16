const aumentar = document.getElementById("aumentar");
aumentar.addEventListener("click", function(){
    let resultado = +document.getElementById("resultado").innerText;
    resultado += 1;
    console.log(resultado);       
    document.getElementById("resultado").textContent = resultado;
    validarDiez(resultado)
    
});

const disminuir = document.getElementById("disminuir");
disminuir.addEventListener("click", function(){
    let resultado = +document.getElementById("resultado").innerText;
    if(resultado > 0){
        resultado -= 1;
    } else{
        resultado = 0;
    }    
    document.getElementById("resultado").textContent = resultado;
    validarDiez(resultado)
});

function validarDiez(resultado){
    if(resultado === 10){
        document.getElementById("resultado").style.color = " rgba(20, 1, 15, 0.874)";
        document.getElementById("resultado").style.backgroundColor = "white";
    } else{
        document.getElementById("resultado").style.color = "";
        document.getElementById("resultado").style.backgroundColor = "";
    }
}




