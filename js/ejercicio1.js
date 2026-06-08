var usuarioVALIDO = "jacinto";
var claveVALIDA = "123456";

var loginForm = document.getElementById("loginF");

loginForm.addEventListener("submit", 
    function(event){
        event.preventDefault();
        var usr1 = document.getElementById("usr").value;
        var contraseña1 = document.getElementById("contraseña").value;

        if(usr1==usuarioVALIDO && contraseña1==claveVALIDA){
            alert("Bienvenido " + usr1);
            alert("PERO COMO...ERA CASI IMPOSIBLE. MUY SOSPECHOSO, NO TE CREO, TE ESTARE VIGILANDO...");
        }
        else{
            alert("NO SE INTRODUJO, Usuario o contraseña, o son incorrectos");
            alert("USTED ES UN IMPOSTOR...")
        }
});
