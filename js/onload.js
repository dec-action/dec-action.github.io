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

  const randomNum = Math.floor(Math.random() * 4) + 1;
  nav_icon = 'img/icon0'+randomNum+'.png';

  var pinfo = sessionStorage.getItem('pinfo');

  if (pinfo !== null) {
    gasRefresh();
  }else{
    createStartView();
  }
});