const portraitQuery = window.matchMedia("(orientation: portrait)");

const portraitAlertModal = new bootstrap.Modal(document.getElementById('portraitAlertModal'), {backdrop: 'static', keyboard: false});
const resultModal = new bootstrap.Modal(document.getElementById('resultModal'), {backdrop: 'static', keyboard: false});

// Check current orientation on load
function checkOrientation(e) {
  if (e.matches) { // portrait
    var cinfo = getCommonInfo();
    if (cinfo) {
      createPortraitAlertModal();
    }else{
      portraitAlertModal.hide();
    }
  }else{ // landscape
    portraitAlertModal.hide();
  }
}

// Run immediately
checkOrientation(portraitQuery);

// Listen for changes
portraitQuery.addEventListener("change", checkOrientation);

// // document
// document.addEventListener('DOMContentLoaded', () => {
//   // Listen for input blur (when the mobile keyboard closes)
//   document.addEventListener('focusout', (e) => {
//     if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
//       // Small delay allows the keyboard animation to finish
//       setTimeout(() => {
//         window.scrollTo({ top: window.scrollY, behavior: 'smooth' });
//       }, 100);
//     }
//   });
// });

$(document).ready(function() {

  const randomNum = Math.floor(Math.random() * 4) + 1;
  // nav_icon = 'img/icon0'+randomNum+'.png';

  var userinfo = getUserInfo();
  var qinfo = getQuizInfo();

  if (qinfo && qinfo.code) {
    gasQuiz(qinfo.code);
  }else{
    createQuizStartView();
  }

});