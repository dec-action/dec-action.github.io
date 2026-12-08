// document
document.addEventListener('DOMContentLoaded', () => {
  // Listen for input blur (when the mobile keyboard closes)
  document.addEventListener('focusout', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      // Small delay allows the keyboard animation to finish
      setTimeout(() => {
        window.scrollTo({ top: window.scrollY, behavior: 'smooth' });
      }, 100);
    }
  });
});

$(document).ready(function() {

  var userinfo = getUserInfo();
  var cinfo = getCommonInfo();

  if (cinfo && cinfo.code) {
    gasCommon(cinfo.code);
  }else{
    createHelperView();
  }

});