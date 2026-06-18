$(document).ready(function(){

    $("#loginForm").submit(function(event){

        event.preventDefault();

        let usuario = $("#usuario").val();
        let password = $("#password").val();

        if(usuario === "admin" && password === "1234"){

            $("#mensaje")
                .text("Ingreso correcto")
                .css("color","green");

            setTimeout(function(){
                window.location.href = "menu.html";
            },1000);

        }else{

            $("#mensaje")
                .text("Usuario o contraseña incorrectos")
                .css("color","red");
        }

    });

});