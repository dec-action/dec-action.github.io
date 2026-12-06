function getCSSClassStr(key) {
  return key.split(' ');
}

function createCustomElement(ele, cssClassKey='') {
  var e = document.createElement(ele);
  if (cssClassKey != '') {
    let arr = cssClassKey.split(' ');
    for (i=0; i<arr.length; i++) {
      // alert(arr[i]);
      e.classList.add(...getCSSClassStr(arr[i]));
    }
    
  }
  
  return e;
}

function hideKeyboard() {
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
}

function createPlayer() {
  var name = document.getElementById('input_name');
  if (name.value) {
    hideKeyboard();
    gasCreatePlayer(name.value);
  }else{
    alert('請輸入你的名字\nPlease input your name');
  }
}

function logout() {
  sessionStorage.clear();
  window.location.replace(YOUR_REDIRECT_URI);
}

// Function to generate a random state value
function generateCryptoRandomState() {
  const randomValues = new Uint32Array(2);
  window.crypto.getRandomValues(randomValues);
  // Encode as UTF-8
  const utf8Encoder = new TextEncoder();
  const utf8Array = utf8Encoder.encode(
    String.fromCharCode.apply(null, randomValues)
  );
  // Base64 encode the UTF-8 data
  return btoa(String.fromCharCode.apply(null, utf8Array))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function oauth2SignIn() {
  // create random state value and store in local storage
  var state = generateCryptoRandomState();
  sessionStorage.setItem('state', state);
  // Google's OAuth 2.0 endpoint for requesting an access token
  var oauth2Endpoint = 'https://accounts.google.com/o/oauth2/v2/auth';
  // Create element to open OAuth 2.0 endpoint in new window.
  var form = document.createElement('form');
  form.setAttribute('method', 'GET'); // Send as a GET request.
  form.setAttribute('action', oauth2Endpoint);
  // Parameters to pass to OAuth 2.0 endpoint.
  var params = {'client_id': YOUR_CLIENT_ID,
                'redirect_uri': YOUR_REDIRECT_URI,
                'scope': 'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile',
                'state': state,
                'include_granted_scopes': 'true',
                'response_type': 'token'};
  // Add form parameters as hidden input values.
  for (var p in params) {
    var input = document.createElement('input');
    input.setAttribute('type', 'hidden');
    input.setAttribute('name', p);
    input.setAttribute('value', params[p]);
    form.appendChild(input);
  }
  // Add form to page and submit it to open the OAuth 2.0 endpoint.
  document.body.appendChild(form);
  form.submit();
}

function getUserInfo() {
  
  var data = sessionStorage.getItem('userinfo');
  if (data == null) {
    return null;
  }else{
    var userinfo = JSON.parse(data);
    return userinfo;    
  }

}

function getPlayerInfo() {
  
  var data = sessionStorage.getItem('pinfo');
  if (data == null) {
    return null;
  }else{
    var userinfo = JSON.parse(data);
    return userinfo;    
  }

}

function gasComMis(code) {
  var content = code;
  on();
  inputModal.hide();
  var userinfo = getUserInfo();
  var url = GAS_URL+'?action=cm&content='+content+'&id='+userinfo.id;
  $.getJSON(url, function(data) {
    if (data !== null) {
      if (data.status=='0') {
        sessionStorage.setItem('userinfo', JSON.stringify(data.res));
        createMainView();
        createSavedView();
      }else{
        createRegErrorView(data.error_msg);
      }
    }
    off();
  });
}

async function gasCreatePlayer(name) {
  on();

  const payload = {
    action: 'createPlayer',
    name: name
  };

  try {
    const response = await fetch(GAS_URL, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8' 
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (data !== null) {
      if (data.status=='0') {
        sessionStorage.setItem('pinfo', JSON.stringify(data.res));
        createPlayBoardView();
      }else{
        createErrorView(data.error_msg);
      }
    }
    off();
  } catch (error) {
    console.error('Failed to read response:', error);
  }
}

function gasRefresh() {
  on();
  confirmModal.hide();
  var pinfo = getPlayerInfo();
  var url = GAS_URL+'?action=refresh&pid='+pinfo.pid;
  $.getJSON(url, function(data) {
    if (data !== null) {
      if (data.status=='0') {
        sessionStorage.setItem('pinfo', JSON.stringify(data.res));
        createPlayBoardView();
        if (data.res.completed.length==6 && !data.res.redeemGift) {
          createRedeemGiftView();
        }
      }else{
        createRegErrorView(data.error_msg);
      }
    }
    off();
  });
}