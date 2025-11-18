(function (window, document) {

  function inicializarFormularioCadastro() {
    var form = document.getElementById('cadastro-form');
    if (!form) return;

    var submitBtn = document.getElementById('submitBtn');
    var dialog = document.getElementById('successDialog');
    var closeModal = document.getElementById('closeModal');

    if (dialog) dialog.setAttribute("aria-modal","true");

    if (dialog && !dialog.showModal) {
      dialog.showModal = function () { dialog.setAttribute('open',''); };
      dialog.close = function () { dialog.removeAttribute('open'); };
    }

    var banner = document.querySelector('.alert-banner');
    if (!banner) {
      banner = document.createElement('section');
      banner.className = 'alert-banner';
      banner.setAttribute('role','status');
      banner.setAttribute('aria-live','polite');
      banner.textContent = 'Cadastro enviado com sucesso!';
      document.body.appendChild(banner);
    }

    function showBanner(msg,duration){
      banner.textContent=msg;
      banner.classList.add('show');
      setTimeout(()=>banner.classList.remove('show'),duration||3500);
    }

    function updateSubmitState(){
      if(submitBtn) submitBtn.disabled=!form.checkValidity();
    }

    updateSubmitState();

    Array.prototype.forEach.call(
      form.querySelectorAll('input'),
      function (input){
        input.addEventListener('input',function(){
          updateSubmitState();
        });
      }
    );

    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(!form.checkValidity()){ form.reportValidity(); return; }

      showBanner('Cadastro enviado com sucesso!');
      dialog.showModal();
      dialog.querySelector('h3').focus();

      form.reset();
      updateSubmitState();
    });

    if(closeModal && dialog){
      closeModal.addEventListener('click',function(){
        dialog.close();
      });
    }
  }

  window.inicializarFormularioCadastro = inicializarFormularioCadastro;
})(window,document);
