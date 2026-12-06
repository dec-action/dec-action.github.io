function updatePageLabels() {
  setInnerHTMLById('title', lab('100001'));
}

function on() {
  document.getElementById('overlay').style.display = 'block';
}

function off() {
  document.getElementById('overlay').style.display = 'none';
}

function setAttributeValueById(id, attr, value) {
  if (document.getElementById(id)) {
    document.getElementById(id).setAttribute(attr, value);
  }
}

function setInnerHTMLById(id, value) {
  if (document.getElementById(id)) {
    document.getElementById(id).innerHTML = value;
  }
}

function showAlertModal(title, body, footer) {
  document.getElementById('alertModalTitle').innerHTML = '';
  document.getElementById('alertModalBody').innerHTML = '';
  document.getElementById('alertModalFooter').innerHTML = '';

  document.getElementById('alertModalTitle').innerHTML = title;
  document.getElementById('alertModalBody').innerHTML = body;
  document.getElementById('alertModalFooter').innerHTML = footer;
  alertModal.show();
}

function showInputModal(title, body, footer) {
  document.getElementById('inputModalTitle').innerHTML = '';
  document.getElementById('inputModalBody').innerHTML = '';
  document.getElementById('inputModalFooter').innerHTML = '';

  document.getElementById('inputModalTitle').innerHTML = title;
  document.getElementById('inputModalBody').innerHTML = body;
  document.getElementById('inputModalFooter').innerHTML = footer;
  inputModal.show();
}

function showConfirmModal(title, body, footer) {
  inputModal.hide();
  document.getElementById('confirmModalTitle').innerHTML = '';
  document.getElementById('confirmModalBody').innerHTML = '';
  document.getElementById('confirmModalFooter').innerHTML = '';

  document.getElementById('confirmModalTitle').innerHTML = title;
  document.getElementById('confirmModalBody').innerHTML = body;
  document.getElementById('confirmModalFooter').innerHTML = footer;
  confirmModal.show();
}
function submitComMisForm(m_type) {
  inputModal.hide();
  gasComMis(m_type);
}


function showScanModal() {
  scanModal.hide();
  scanModal.show();
  setTimeout(function () {
    if (html5QrcodeScanner.getState() == Html5QrcodeScannerState.PAUSED) html5QrcodeScanner.resume();
  }, 1000);
  
}


function createErrorView(err_msg) {
  var contentHTML = '';
  contentHTML += '<div class="text-center"><div class="row justify-content-center"><div class="col-6"><img class="img-fluid mt-5 mb-5" src="img/error.png" class="d-block w-70" alt=""></div></div>';
  contentHTML += '<h3><span class="badge rounded-pill text-bg-danger'+'">'+err_msg+'</span></h3></div>';
  showAlertModal('錯誤 Error', contentHTML, '');
}

function createSuccessView() {
  var contentHTML = '';
  contentHTML += '<div class="text-center"><div class="row justify-content-center"><div class="col-6"><img class="img-fluid mt-5 mb-5" src="img/success.png" class="d-block w-70" alt=""></div></div>';
  contentHTML += '<h3><span class="badge rounded-pill text-bg-success'+'">完成</span></h3></div>';
  showAlertModal('成功', contentHTML, '');
}

function createScanView() {
  showScanModal();
}

function getNavHtml() {
  var userinfo = getUserInfo();
  var html = '';
  html += '<nav class="navbar navbar-light" style="background-color: #FCF9F4;">';
  html += '  <div class="container-fluid mx-4 my-1">';
  html += '    <a class="navbar-brand" href="#"  onclick="createMainView()">';
  html += '      <img src="img/ico_consideration.svg" width="28" height="28" alt="">  ';
  html += '<span class="mx-2">'+app_name+'</span>';
  html += '    </a>';
  html += '      <button class="btn btn-light text-warning"><i class="fa fa-user-circle" style="font-size:28px;" onclick="return createProfileView();"></i></button>';
  html += '    </div>';
  
  html += '  </div>';
  html += '</nav>';
  return html;
}

function getFooterHtml() {
  var userinfo = getUserInfo();
  var html = '';
  html += '<nav class="navbar navbar-expand-lg bg-body-tertiary">';
  html += '  <div class="container-fluid mx-4 my-1">';
  html += '    <div class="container navbar-brand col-12">';
  html += '    <div class="row">';
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createMainView();"><i class="fa-solid fa-clipboard-check" style="font-size:28px;"></i></button></div>';
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createRankingView();"><i class="fa-solid fa-ranking-star" style="font-size:28px;"></i></button></div>';
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createLogoutView();"><i class="fa-solid fa-arrow-right-from-bracket" style="font-size:28px;"></i></button></div>';
  html += '    </div>';
  html += '    </div>';

  html += '  </div>';
  html += '</nav>';
  return html;

}

function getNavHtml_player() {
  var pinfo = getPlayerInfo();
  var html = '';
  html += '<nav class="navbar navbar-light" style="background-color: #FCF9F4;">';
  html += '  <div class="container-fluid mx-4 my-1">';
  html += '    <a class="navbar-brand" href="#"  onclick="createPlayBoardView()">';
  html += '      <img src="img/icon.png" width="36" height="36" alt="">  ';
  html += '<span class="mx-2">歡迎 Welcome, '+pinfo.name+'!</span>';
  html += '    </a>';
  html += '    </div>';
  
  html += '  </div>';
  html += '</nav>';
  return html;
}

function getFooterHtml_player() {
  var pinfo = getPlayerInfo();
  var html = '';
  html += '<nav class="navbar navbar-expand-lg bg-body-tertiary">';
  html += '  <div class="container-fluid mx-4 my-1">';
  html += '    <div class="container navbar-brand col-12">';
  html += '    <div class="row">';
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createPlayBoardView();"><i class="fa-solid fa-gift" style="font-size:28px;"></i></button></div>';
  // html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createRankingView();"><i class="fa-solid fa-ranking-star" style="font-size:28px;"></i></button></div>';
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createEndGameView();"><i class="fa-solid fa-arrow-right-from-bracket" style="font-size:28px;"></i></button></div>';
  html += '    </div>';
  html += '    </div>';

  html += '  </div>';
  html += '</nav>';
  return html;

}

function createEndGameView() {

  initViews();
  header.innerHTML = getNavHtml_player();
  footer.innerHTML = getFooterHtml_player();

  var div = createCustomElement('div', 'container col_11');
  content.appendChild(div);
  div.id = 'logoutPage';
  // div.innerHTML = '<div class="d-flex col flex-column align-items-center mt-5 mb-5"><div id="qrcode"></div></div>';

  var html = '<div class="container col-11 mt-5">';
  html += '<div class="d-flex col flex-column align-items-center">';
  html += '<button type="button" class="btn btn-danger col-12 col-lg-4" onclick="return logout();">退出 Quit</button>';
  html += '</div>';
  html += '</div>';
  div.innerHTML = html;
}

function createLogoutView() {

  // var userinfo = getUserInfo();
  initViews();
  // if (userinfo.name == null){
  //   setHeaderTitle('h2', 'Invalid User');
  //   return;
  // }
  header.innerHTML = getNavHtml();
  footer.innerHTML = getFooterHtml();

  var div = createCustomElement('div', 'container col_11');
  content.appendChild(div);
  div.id = 'logoutPage';
  // div.innerHTML = '<div class="d-flex col flex-column align-items-center mt-5 mb-5"><div id="qrcode"></div></div>';

  var html = '<div class="container col-11 mt-5">';
  html += '<div class="d-flex col flex-column align-items-center">';
  html += '<button type="button" class="btn btn-danger col-12 col-lg-4" onclick="return logout();">登出</button>';
  html += '</div>';
  html += '</div>';
  div.innerHTML = html;
}

function createProfileView() {
  var userinfo = getUserInfo();
  var body = '';
  body += '<p>顯示名稱 Display Name: <strong>'+userinfo.name+'</strong></p>'
  body += '<p><a href="https://forms.gle/jK395Byn81KtFywa7">更改顯示名稱 Change Display Name</a></p>';
  

  showInputModal('個人檔案 Profile',body,'');
}

function createSavedView() {
  const i = Math.floor(Math.random() * (cheerUpMsg.length));
  // const rnum2 = Math.floor(Math.random() * 6) + 1;

  var body = '';
  body = '<div class="d-flex justify-content-center" style="height: 120px;">';
  body += '<div class="bg-light rounded-circle d-flex align-items-center justify-content-center" style="width: 120px; height: 120px;">';
  body += '  <img src="img/'+cheerUpMsg[i][0]+'" class="w-50 h-50 object-fit-contain" alt="Icon">';
  body += '</div>';
  body += '</div>';
  body += '<div class="text-center">';
  body += '<br>';
  body += cheerUpMsg[i][2];
  body += '</div>';

  showAlertModal(cheerUpMsg[i][1],body,'');
}

function createMissionView(i) {

  var ind = i-1;
  var m_type = 'm0'+i;

  var title = 'Mission '+i;
  title += '<a class="btn" data-bs-toggle="collapse" href="#collapseExample" role="button" aria-expanded="true" aria-controls="collapseExample">';
  title += '<i class="fa fa-info-circle text-secondary mx-2" style="font-size:18px;"></i>';
  title += '</a>';

  var body = '';
  body += '<div class="collapse show" id="collapseExample">';
  body += '  <div class="card card-body mb-3">';
  body += m_desc[ind];
  body += '  </div>';
  body += '</div>';

  body += '<div>';

  var userinfo = getUserInfo();
  var arr = userinfo.m[m_type];

  if (arr) {
    arr.forEach(n => {
      body += '<span class="badge bg-'+(userinfo.my_m && userinfo.my_m.name == n ? 'warning' : 'transparent')+' text-dark mx-1 my-1">'+n+'</span>';
    });
  }else{
    body += '成為第一個吧！ Be the first!';
  }
  body += '</div>';


  var footer = (userinfo.my_m && userinfo.my_m.comis.includes(m_type)) ? '' : '<div class="d-flex col flex-column align-items"><button type="button" class="btn btn-warning" onclick="return submitComMisForm(&#39;'+m_type+'&#39;);">我已完成！ I have completed!</button></div>';

  showInputModal(title,body,footer);


}

function createRankingView() {

  var userinfo = getUserInfo();
  initViews();
  if (userinfo.name == null){
    setHeaderTitle('h2', 'Invalid User');
    return;
  }
  header.innerHTML = getNavHtml();
  footer.innerHTML = getFooterHtml();

  var r_data = userinfo.r ? userinfo.r : null;

  var div = createCustomElement('div', 'container col_11');
  content.appendChild(div);
  div.id = 'RankingPage';
  var html = '<div class="container col-11 mt-5 pb-5"><ul class="list-group pb-5 mb-5">';
  html += '<li class="list-group-item d-flex justify-content-between align-items-center text-bg-warning">';
  html += '<strong>排行榜 Ranking</strong>';
  if (r_data) {
    html += '<span class="badge bg-light text-dark"><small>'+r_data.t+'</small></span>';
  }
  html += '</li>';

  if (r_data) {

    var rjson = {
      "6":[],
      "5":[],
      "4":[],
      "3":[],
      "2":[],
      "1":[]
    };

    r_data.r.forEach(p => {

      if (rjson.hasOwnProperty(p[1])) {
        var arr = rjson[p[1]];
        arr.push(p[0]);
        rjson[p[1]] = arr;
      }
    });
    for (var i = 6; i >= 1; i--) {
      if (rjson[i].length>0) {
        html += '<li class="list-group-item text-center">';
        html += '<div class="col-12"><span class="badge pill bg-transparent text-warning" style="font-size:20px;">';
        for (var j = 0; j < i; j++) {
          html += '<i class="fa-solid fa-star"></i>';
        }
        html += '</span>';
        html += '<br><span class="badge rounded-pill bg-warning text-dark mb-1">';
        html += rjson[i].length;

        html += '</span>';
        html += '<div>';
        for (var h = 0; h < rjson[i].length; h++) {
            html += '<strong>'+rjson[i][h]+'</strong><br>';
        }
        html += '</div></div>';
        html += '</li>';

      }
    }
    console.log(JSON.stringify(rjson,0,2))

  }else{
    html += '<li class="list-group-item d-flex justify-content-between align-items-center ">';
    html += '成為第一個吧！ Be the first!';
    html += '</li>';
  }

  html += '</ul>';
  html += '</div>';
  div.innerHTML = html;

}

function createMainView() {
  initViews();
  var userinfo = getUserInfo();
  initViews();
  if (userinfo.name == null){
    setHeaderTitle('h2', 'Invalid User');
    return;
  }
  header.innerHTML = getNavHtml();
  footer.innerHTML = getFooterHtml();

  var div = createCustomElement('div', 'container col_11');
  content.appendChild(div);
  div.id = 'mainPage';
  var html = '<div class="container col-11 mt-5"><ul class="list-group">';
  html += '<li class="list-group-item d-flex justify-content-between align-items-center text-bg-warning">';
  html += '<strong>參與人數 No. of Partcipants</strong><span class="badge rounded-pill bg-light text-dark"><strong>'+(userinfo.r && userinfo.r.r ? userinfo.r.r.length : '0')+'</strong></span>';
  html += '</li>';
  html += '</ul>';
  html += '<div class="container col-12 text-center mt-2 mb-5 px-1 py-2">';

  for (var i = 1; i <= 6; i++) {
    var m_type = 'm0'+i;
    html += '<button class="btn btn-light bg-white text-dark mx-2 my-3" onclick="return createMissionView('+i+');"><div class="my-2"><strong class="m-2">Mission '+i+' </strong>';
    html += '<i class="fa fa-check-circle text-'+(userinfo.my_m && userinfo.my_m.comis && userinfo.my_m.comis.includes(m_type) ? 'success' : 'light')+'" style="font-size:14px;"></i>';
    html += '<hr><h1 class="text-warning">'+(userinfo.m && userinfo.m[m_type] ? userinfo.m[m_type].length : 0)+'</h1></div></button>';
  }

  html += '<br><br><br>';

  html += '</div>';
  // html += '</li>';
  // html += '</ul>';
  html += '</div>';
  div.innerHTML = html;

}

function createRedeemGiftView() {

  var pinfo = getPlayerInfo();
  var body = '';
  body = '<div class="d-flex justify-content-center" style="height: 120px;">';
  body += '<div class="bg-light rounded-circle d-flex align-items-center justify-content-center" style="width: 120px; height: 120px;">';
  body += '  <img src="img/ico_compliment.svg" class="w-50 h-50 object-fit-contain" alt="Icon">';
  body += '</div>';
  body += '</div>';
  body += '<div class="text-center">';
  body += '<br>';
  body += '請來領取你的禮物<br>Please come pick up your gift';
    body += '<div class="d-flex col flex-column align-items-center mt-4 mb-5"><div id="qrcode"></div></div>';
  body += '</div>';

  var footer = '<div class="d-flex col flex-column align-items-center"><button type="button" id="cancelOrderBtn" class="btn btn-warning mx-5 px-5 text-center" onclick="return gasRefresh();">OK</button></div>';
  showConfirmModal('勁啊 Well Done!',body,footer);
  var qrcode = new QRCode("qrcode",{"text": window.btoa('act=gift&c='+pinfo.pid), "width":200, "height":200});
}

function createStampQRView() {
  var pinfo = getPlayerInfo();
  var body = '<div class="container col-11 mt-3 mb-3"><ul class="list-group">';

  body += '<li class="list-group-item d-flex justify-content-between align-items-center text-bg-warning">';
  body += '<div class="d-flex col flex-column align-items-center"><strong>'+pinfo.name+'</strong></div>';
  body += '</li>';
  body += '<li class="list-group-item d-flex justify-content-between align-items-center">';
  body += '<div class="d-flex col flex-column align-items-center mt-3 mb-3"><div id="qrcode"></div></div>';
  body += '</li>';
  body += '</ul>';
  body += '</div>';

  var footer = '<div class="d-flex col flex-column align-items-center"><button type="button" id="cancelOrderBtn" class="btn btn-warning mx-5 px-5 text-center" onclick="return gasRefresh();">OK</button></div>';
  showConfirmModal('收集印花 Collect Stamp',body,footer);
  var qrcode = new QRCode("qrcode",{"text": window.btoa('act=collect&c='+pinfo.pid), "width":200, "height":200});
}

function createPlayBoardView() {
  var pinfo = getPlayerInfo();

  initViews();
  if (pinfo.name == null){
    setHeaderTitle('h2', 'Invalid User');
    return;
  }
  header.innerHTML = getNavHtml_player();
  footer.innerHTML = getFooterHtml_player();

  var div = createCustomElement('div', 'container col_11');
  content.appendChild(div);
  div.id = 'mainPage';
  var html = '<div class="container col-11 mt-5 pb-5"><ul class="list-group pb-5 mb-5">';
  html += '<li class="list-group-item d-flex justify-content-between align-items-center text-bg-warning">';
  html += '<strong>印花卡 Stamp card</strong>';
  html += '</li>';
  html += '<li class="list-group-item d-flex justify-content-between align-items-center ">';
  html += '<div class="container col-12 text-center mt-2 mb-2 px-1 py-2">';

  for (var i = 1; i <= 6; i++) {
    var bid = 'b0'+i;

    if (pinfo.completed.includes(bid)) {
      html += '<img src="img/completed.png" class="rounded mx-2 my-2" width="75" height="75">';
    }else{
      html += '<img src="img/incomplete.png" class="rounded mx-2 my-2" width="75" height="75">';
    }
    
  }
  html += '</div>';
  html += '</li>';
  html += '</ul>';

  html += '<div class="text-center">';
  if (pinfo.completed.length<6) {
    html += '<button type="button" class="btn btn-warning btn-lg text-white" onclick="createStampQRView()"><i class="fa-solid fa-stamp" style="font-size:28px;"></i></button>';
  }
  html += '</div>';

  html += '</div>';
  div.innerHTML = html;
}

function createInputNameView() {

  var body = '<div class="container col-11 mt-3 mb-3">';

  body += '<input class="form-control text-center align-self-center" id="input_name" placeholder="你的名字 Your Name">';

  body += '</div>';

  var footer = '<div class="d-flex col flex-column align-items-center"><button type="button" id="cancelOrderBtn" class="btn btn-warning mx-5 px-5 text-center" onclick="return createPlayer();">OK</button></div>';
  showInputModal('開始遊戲 Start Game',body,footer);
}

function createStartView() {
  initViews();
  setHeaderTitle('h2', '  ');
  var div = createCustomElement('div', 'd-flex col flex-column align-items-center');
  div.id='game';
  var div2 = createCustomElement('form', 'form-signin');
  var div3 = createCustomElement('div', 'text-center');
  var img = document.createElement('img');
  img.classList.add('my-5');
  img.src = 'img/icon.png';
  img.width = '150';
  img.height = '150';
  div3.appendChild(img);
  div2.appendChild(div3);
  // var h1 = createCustomElement('h2', 'h2 mb-5 font-weight-normal');
  // h1.innerHTML = '攤位遊戲 Booths';
  // div3.appendChild(h1);
  var input_name = createCustomElement('input', 'form-control text-center align-self-center');
  input_name.id = 'input_name';
  input_name.placeholder = '你的名字 Your Name';
  var btn_start = createCustomElement('btn', 'btn btn-warning btn-block text-center align-self-center mt-3 mb-3 w-100');
  btn_start.innerHTML = '開始遊戲 Start Game';
  btn_start.onclick = function() { createPlayer(); };
  div2.appendChild(input_name);
  div2.appendChild(btn_start);
  div.appendChild(div2);
  content.appendChild(div);
}

function createGLoginView() {
  initViews();
  setHeaderTitle('h2', '  ');
  var div = createCustomElement('div', 'd-flex col flex-column align-items-center');
  div.id='signin';
  var div2 = createCustomElement('form', 'form-signin');
  var div3 = createCustomElement('div', 'text-center');
  var img = document.createElement('img');
  img.classList.add('my-5');
  img.src = 'img/ico_consideration.svg';
  img.width = '150';
  img.height = '150';
  div3.appendChild(img);
  div2.appendChild(div3);
  var h1 = createCustomElement('h2', 'h2 mb-5 font-weight-normal');
  h1.innerHTML = 'WE DO<br>@HK';
  div3.appendChild(h1);
  var btn_glogin = createCustomElement('btn', 'btn btn-warning btn-block text-center align-self-center mt-3 mb-3');
  btn_glogin.innerHTML = 'Sign in with Google';
  btn_glogin.onclick = function() { oauth2SignIn(); };
  div2.appendChild(btn_glogin);
  div.appendChild(div2);
  content.appendChild(div);
}

function initViews() {
  header.innerHTML = '';
  content.innerHTML = '';
  footer.innerHTML = '';
}

function setHeaderTitle(ele, text) {
  header.innerHTML = '';

  var title = createCustomElement(ele, 'title');
  title.innerHTML = text;
  header.appendChild(title);
}