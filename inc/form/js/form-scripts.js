/* ============================================================
   Formulário de contacto Artrustico — versão estática
   ------------------------------------------------------------
   DESTINATÁRIO POR CONFIRMAR.
   O formulário NÃO envia para nenhum email enquanto o destino
   não for configurado abaixo. O email do autor do modelo
   original foi removido e nunca recebe mensagens.

   Para ativar (depois de confirmar o email destinatário):
   1. Criar um formulário num serviço estático (ex.: Formspree,
      Web3Forms ou Netlify Forms) com o email confirmado.
   2. Colar aqui o endpoint desse serviço, substituindo o
      marcador abaixo.
   ============================================================ */
var ARTRUSTICO_FORM_ENDPOINT = "DESTINATARIO_POR_CONFIRMAR";
/* Exemplo depois de configurado:
   var ARTRUSTICO_FORM_ENDPOINT = "https://formspree.io/f/XXXXXXX"; */

$("#contactForm").validator().on("submit", function (event) {
    if (event.isDefaultPrevented()) {
        formError();
        submitMSG(false, "Erro no preenchimento do formulário?");
    } else {
        event.preventDefault();
        submitForm();
    }
});

function submitForm() {
    if (!ARTRUSTICO_FORM_ENDPOINT ||
        ARTRUSTICO_FORM_ENDPOINT === "DESTINATARIO_POR_CONFIRMAR") {
        formError();
        submitMSG(false, "Formulário por ativar: destinatário por confirmar. " +
            "Use os contactos indicados nesta página.");
        return;
    }
    var name = $("#name").val();
    var email = $("#email").val();
    var message = $("#message").val();
    $.ajax({
        type: "POST",
        url: ARTRUSTICO_FORM_ENDPOINT,
        data: { name: name, email: email, message: message },
        success: function () {
            formSuccess();
        },
        error: function () {
            formError();
            submitMSG(false, "Erro no envio. Tente novamente.");
        }
    });
}

function formSuccess() {
    $("#contactForm")[0].reset();
    submitMSG(true, "Mensagem enviada. Obrigado!");
}

function formError() {
    $("#contactForm").removeClass().addClass("shake animated")
        .one("webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend",
        function () { $(this).removeClass(); });
}

function submitMSG(valid, msg) {
    var msgClasses = valid ? "h3 text-center tada animated text-success"
                           : "h3 text-center text-danger";
    $("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
}
