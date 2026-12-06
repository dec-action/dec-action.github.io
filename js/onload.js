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

  var pinfo = sessionStorage.getItem('pinfo');

  if (pinfo !== null) {
    gasRefresh();
  }else{
    createStartView();
  }
  
  /*
  localStorage.clear();
  gid = sessionStorage.getItem('gid');
  // login
  var access_token = '';
  // Parse query string to see if page request is coming from OAuth 2.0 server.
  var fragmentString = location.hash.substring(1);
  var params = {};
  var regex = /([^&=]+)=([^&]*)/g, m;
  while (m = regex.exec(fragmentString)) {
    params[decodeURIComponent(m[1])] = decodeURIComponent(m[2]);
  }
  if (Object.keys(params).length > 0 && params['state'] && params['access_token']) {
    access_token = params['access_token'];
  }else{
    access_token = sessionStorage.getItem('access_token');
  }
  if (access_token !== null) {
    on();
    var url = GAS_URL+'?action=login&token='+access_token;
    $.getJSON(url, function(data) {
      if (data !== null) {
        if (data.status=='0') {
          window.history.pushState({}, document.title, "?");
          sessionStorage.setItem('userinfo', JSON.stringify(data.res));
          sessionStorage.setItem('access_token', access_token);
          createMainView();
          console.log(JSON.stringify(data.res),0,2);
          off();
        }else{
          alert('已過期，請重新登入');
          logout();
        }
      }
    });
  }else{
    off();
    createGLoginView();
  }
  */
});