
//Defini  los datos que voy a usar
const mayusculas = "ABCDEFGHIJKLMNOPQSTUWXYZ";
const minusculas = "abcdefghijklmnopqstuwxyz";
const numeros = "0123456789"
const simbolos = "!@#$%^&*()/*-?<>{}[]|~`"


//obtengo los valores de los inputs del html 
function passwordGenerator(){
     let contrasena = "";
     let caracteres = "";
    //agregar datos del html a variable:
    const tamano = parseInt (document.getElementById("input").value); //parsea a int 
    const mayuscula= document.getElementById("checkbox1") //incluir maysucu
    const minuscula = document.getElementById("checkbox2");
    const numero = document.getElementById("checkbox3");
    const simbolo = document.getElementById("checkbox4");

    //comprobar que seleciono el usuiario
    if(mayuscula.checked){
        caracteres+= mayusculas;
    }
     if(minuscula.checked){
        caracteres+= minusculas;
    }
    if(numero.checked){
            caracteres+= minusculas;
        }
    if(simbolo.checked){
            caracteres+= simbolos;
    }
    if(caracteres=== ''){
        alert("personliza tu contrasena primero")
    }

    for(let i=0 ; i< tamano ; i++){
        const randomIndice = Math.floor(Math.random() * caracteres.length);
        contrasena += caracteres[randomIndice];

    }
    document.getElementById("contrasena-text").value = contrasena;


}

function copiarPassword(){
    let copiaPassword = document.getElementById("contrasena-text")
    copiaPassword.select();
    navigator.clipboard.writeText(copiaPassword.value);
    alert("Contrasena copiado con exito!");

}