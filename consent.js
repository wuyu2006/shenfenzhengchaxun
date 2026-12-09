(function(){
  var gate = document.getElementById('consentGate');
  if(!gate) return;

  var check = document.getElementById('consentCheck');
  var btn = document.getElementById('consentBtn');
  var body = document.body;

  body.style.overflow = 'hidden';
  check.checked = false;
  btn.disabled = true;

  check.addEventListener('change', function(){
    btn.disabled = !check.checked;
  });

  function focusables(){
    return Array.prototype.filter.call(
      gate.querySelectorAll('input, button'),
      function(el){ return !el.disabled; }
    );
  }

  document.addEventListener('keydown', function(e){
    if(!document.body.contains(gate)) return;

    if(e.key === 'Escape' || e.key === 'Esc'){
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if(e.key === 'Tab'){
      var list = focusables();
      if(!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if(e.shiftKey && document.activeElement === first){
        e.preventDefault();
        last.focus();
      }else if(!e.shiftKey && document.activeElement === last){
        e.preventDefault();
        first.focus();
      }else if(!gate.contains(document.activeElement)){
        e.preventDefault();
        first.focus();
      }
    }
  }, true);

  gate.addEventListener('mousedown', function(e){
    if(e.target === gate) e.preventDefault();
  });

  btn.addEventListener('click', function(){
    if(!check.checked) return;

    gate.parentNode.removeChild(gate);
    body.style.overflow = '';

    var target = document.querySelector('main h1') || document.querySelector('main');
    if(target){
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });

  check.focus();
})();
