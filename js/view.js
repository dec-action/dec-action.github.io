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

function createPortraitAlertModal() {
  var contentHTML = '';
  contentHTML += '<div class="text-center"><div class="row justify-content-center"><div class="col-6"><img class="img-fluid mt-5 mb-5" src="img/warn.png" class="d-block w-70" alt=""></div></div>';
  contentHTML += '<h3><span class="badge rounded-pill text-bg-warning'+'">不支援豎屏</span></h3></div>';

  document.getElementById('portraitAlertModalTitle').innerHTML = '注意';
  document.getElementById('portraitAlertModalBody').innerHTML = contentHTML;
  document.getElementById('portraitAlertModalFooter').innerHTML = '';
  portraitAlertModal.show();
}

function showResultModal(title, body, footer) {
  header.innerHTML = '';
  content.innerHTML = '';
  document.getElementById('resultModalTitle').innerHTML = '';
  document.getElementById('resultModalBody').innerHTML = '';
  document.getElementById('resultModalFooter').innerHTML = '';

  document.getElementById('resultModalTitle').innerHTML = title;
  document.getElementById('resultModalBody').innerHTML = body;
  document.getElementById('resultModalFooter').innerHTML = footer;
  resultModal.show();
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

function getNavHtml_player() {
  var pinfo = getPlayerInfo();
  var html = '';
  html += '<nav class="navbar navbar-light mt-3" style="background-color: #FCF9F4;">';
  html += '  <div class="container-fluid mx-4">';
  html += '    <a class="navbar-brand" href="#"  onclick="createPlayBoardView()">';
  html += '      <img src="'+nav_icon+'" height="36" alt="">  ';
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
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createPlayBoardView();"><i class="fa-regular fa-house" style="font-size:28px;"></i></button></div>';
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createLogoutView_player();"><i class="fa-solid fa-arrow-right-from-bracket" style="font-size:28px;"></i></button></div>';
  html += '    </div>';
  html += '    </div>';

  html += '  </div>';
  html += '</nav>';
  return html;

}



function getNavHtml_helper() {
  var userinfo = getUserInfo()
  var html = '';
  html += '<nav class="navbar navbar-light mt-3" style="background-color: #FCF9F4;">';
  html += '  <div class="container-fluid mx-4">';
  html += '    <a class="navbar-brand" href="#"  onclick="createPlayBoardView()">';
  html += '      <img src="'+nav_icon+'" height="36" alt="">  ';
  html += '<span class="mx-2">攤位遊戲 <small><small><small><span class="badge text-bg-warning">工作人員</span></small></small></small></span>';
  html += '    </a>';
  html += '      <button class="btn btn-light text-warning"><i class="fa-solid fa-id-card-clip" style="font-size:28px;" onclick="return createInputHelperBooth();"></i></button>';
  html += '    </div>';
  html += '  </div>';
  html += '</nav>';
  return html;
}

function getFooterHtml_helper() {
  var html = '';
  html += '<nav class="navbar navbar-expand-lg bg-body-tertiary">';
  html += '  <div class="container-fluid mx-4 my-1">';
  html += '    <div class="container navbar-brand col-12">';
  html += '    <div class="row">';
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createHelperBoardView();"><i class="fa-regular fa-house" style="font-size:28px;"></i></button></div>';
  html += '      <div class="col text-center"><button class="btn btn-light text-warning" type="button" onclick="return createLogoutView_helper();"><i class="fa-solid fa-arrow-right-from-bracket" style="font-size:28px;"></i></button></div>';
  html += '    </div>';
  html += '    </div>';

  html += '  </div>';
  html += '</nav>';
  return html;

}


function getNavHtml_quiz() {
  var pinfo = getPlayerInfo();
  var html = '';
  html += '<nav class="navbar navbar-light shadow-sm " style="background-color: #FFFFFF;">';
  html += '  <div class="container-fluid mx-5 px-5 my-3">';
  html += '      <div class="col-3"><h5><span class="badge rounded-pill text-bg-light">'+pinfo.name+' <span class="badge rounded-pill text-bg-warning" id="score">'+score+'</span></span><h5></div>';
  html += '<div class="col-7"><h5>關於聖誕節，你知道多少？ How Much Do You Know About Christmas?</h5></div>';
  
  html += '<div class="col-2"><div class="progress" style="height: 10px;width: 100%;"><div id="progressBar" class="progress-bar bg-warning" role="progressbar" style="width: 100%;"></div></div></div>';
  
  html += '    </div>';
  html += '  </div>';
  html += '</nav>';
  return html;
}

function createLogoutView_player() {

  initViews();
  header.innerHTML = getNavHtml_player();
  footer.innerHTML = getFooterHtml_player();

  var div = createCustomElement('div', 'container col_11');
  content.appendChild(div);
  div.id = 'logoutPage';

  var html = '<div class="container col-11 mt-5">';
  html += '<div class="d-flex col flex-column align-items-center">';
  html += '<button type="button" class="btn btn-danger col-12 col-lg-4" onclick="return logout();">退出 Quit</button>';
  html += '</div>';
  html += '</div>';
  div.innerHTML = html;
}


function createLogoutView_helper() {

  initViews();
  header.innerHTML = getNavHtml_helper();
  footer.innerHTML = getFooterHtml_helper();

  var div = createCustomElement('div', 'container col_11');
  content.appendChild(div);
  div.id = 'logoutPage';

  var html = '<div class="container col-11 mt-5">';
  html += '<div class="d-flex col flex-column align-items-center">';
  html += '<button type="button" class="btn btn-danger col-12 col-lg-4" onclick="return logout();">退出 Quit</button>';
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
  body = '<div class="d-flex justify-content-center mt-3" style="height: 120px;">';
  body += '<div class="bg-light rounded-circle d-flex align-items-center justify-content-center" style="width: 120px; height: 120px;">';
  body += '  <img src="img/ico_compliment.svg" class="w-50 h-50 object-fit-contain" alt="Icon">';
  body += '</div>';
  body += '</div>';
  body += '<div class="text-center">';
  body += '<br>';
  body += '請來領取你的禮物<br>Please come pick up your gift';
    body += '<div class="d-flex col flex-column align-items-center mt-4 mb-4"><div id="qrcode"></div></div>';
  body += '</div>';

  var footer = '<div class="d-flex col flex-column align-items-center"><button type="button" id="cancelOrderBtn" class="btn btn-warning mx-5 px-5 text-center" onclick="return gasRefresh();">OK</button></div>';
  showConfirmModal('多謝 Thank you',body,footer);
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

  var footer = '<div class="d-flex col flex-column align-items-center"><button type="button" id="stampBtn" class="btn btn-warning mx-5 px-5 text-center" onclick="return gasRefresh();">OK</button></div>';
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
  // html += '<div class="alert alert-warning" role="alert"><strong>ID: '+pinfo.pid.slice(-4)+'</strong></div>';
  html += '<li class="list-group-item d-flex justify-content-between align-items-center text-bg-warning">';
  html += '<strong>印花卡 Stamp card</strong>';
  html += '<span class="badge text-bg-light">ID: '+pinfo.pid.slice(-4)+'</span>';
  html += '</li>';
  html += '<li class="list-group-item d-flex justify-content-between align-items-center ">';
  html += '<div class="container col-12 text-center mt-2 mb-2 px-1 py-2">';

    console.log(JSON.stringify(pinfo,0,2));
  if (pinfo && pinfo.booths) {


    Object.keys(pinfo.booths).forEach(key => {
      if (pinfo.completed.includes(key)) {
        html += '<img src="img/completed.png" class="rounded mx-2 my-2" width="75" height="75">';
      }else{
        html += '<img src="img/incomplete.png" class="rounded mx-2 my-2" width="75" height="75">';
      }
    });

  }else{
    html += '<span>沒有服務 No Services</span>';
  }

  html += '</div>';
  html += '</li>';
  html += '</ul>';


  if (pinfo && pinfo.booths) {
    html += '<div class="text-center">';
    if (pinfo.completed.length<6) {
      html += '<button type="button" class="btn btn-warning btn-lg text-white" onclick="createStampQRView()"><i class="fa-solid fa-stamp" style="font-size:28px;"></i></button>';
    }
    html += '</div>';
  }

  html += '</div>';
  div.innerHTML = html;
}

function createStartView() {
  initViews();
  setHeaderTitle('h2', '  ');
  var div = createCustomElement('div', 'd-flex flex-column align-items-center mt-5');
  div.id='game';
  var div3 = createCustomElement('div', 'text-center col-8');
 
  div.appendChild(div3);

  var html = '';
  html += '<img class="col-12 col-lg-4 col img-fluid mt-1 mb-1" src="img/img01.png" alt="">';
  html += '<h2 class="font-weight-normal">攤位遊戲 Game Booths</h2>';
  html += '<div class="input-group col-11 mt-5">';
  html += '  <input type="text" class="form-control" placeholder="你的名字 Your Name" aria-label="你的名字 Your Name" aria-describedby="button-addon2" id="input_name">';
  html += '  <button class="btn btn-warning" type="button" id="button-addon2" onclick="return createPlayer();">出發 GO</button>';
  html += '</div>';

  var helper_link = '';
  helper_link += '<nav class="navbar navbar-expand-lg bg-body-tertiary">';
  helper_link += '  <div class="container-fluid mx-4 my-1">';
  helper_link += '    <div class="container navbar-brand col-12">';
  helper_link += '    <div class="row">';
  helper_link += '      <div class="col text-center"><p><a href="#" class="link-warning link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover" onclick="window.location.href = &#39;helper.html&#39;">工作人員↗</a></p></div>';
  helper_link += '    </div>';
  helper_link += '    </div>';

  helper_link += '  </div>';
  helper_link += '</nav>';

  footer.innerHTML = helper_link;


  div3.innerHTML = html;
  content.appendChild(div);
}

function createTimerView() {
  document.getElementById('ttooltitle').innerHTML = '倒數計時';

  var input_timer = document.getElementById('input_timer');
  var input_stopwatch = document.getElementById('input_stopwatch');
  var div_timer = document.getElementById('timer');
  var min = parseInt(document.getElementById('min').value, 10);
  var sec = parseInt(document.getElementById('sec').value, 10);
  if (min*60+sec >0 && min < 60 && sec < 60 && min >= 0 && sec >= 0) {
    var body = '';
    body += '    <div class="alert alert-warning">';
    body += '      <h1 id="display" class="display-3 fw-bold font-monospace my-3 text-center">'+(min<10?'0':'')+min+':'+(sec<10?'0':'')+sec+'</h1>';
    body += '      <div class="progress mb-4" style="height: 10px;">';
    body += '        <div id="progressBar" class="progress-bar bg-warning" role="progressbar" style="width: 100%;"></div>';
    body += '      </div>';
    body += '      <div class="d-flex justify-content-center gap-2">';
  body += '        <button id="resetBtn" class="btn btn-warning px-4"><i class="fa-solid fa-arrows-rotate"></i></button>';
  body += '        <button id="pauseBtn" class="btn btn-warning px-4" disabled><i class="fa-solid fa-pause"></i></button>';
  body += '        <button id="startBtn" class="btn btn-warning px-4"><i class="fa-solid fa-play"></i></button>';
    body += '      </div>';
    body += '    </div>';
    input_stopwatch.innerHTML = '';
    input_timer.innerHTML = '';
    div_timer.innerHTML = body;
    timer(min,sec);
  }else{
    alert('請輸入有效的時間');
  }
}

function createStopwatchView() {

  document.getElementById('ttooltitle').innerHTML = '計時器';

  var input_timer = document.getElementById('input_timer');
  var input_stopwatch = document.getElementById('input_stopwatch');
  var div_stopwatch = document.getElementById('stopwatch');
  var body = '';
  body += '    <div class="alert alert-warning">';
  body += '      <h1 class="display-4 fw-bold font-monospace my-4 text-center">';
  body += '        <span id="hmsDisplay">00:00:00</span><span id="csDisplay" class="fs-3 text-muted">.00</span>';
  body += '      </h1>';
  body += '      <div class="d-flex justify-content-center gap-2">';
  body += '        <button id="resetBtn" class="btn btn-warning px-4"><i class="fa-solid fa-arrows-rotate"></i></button>';
  body += '        <button id="pauseBtn" class="btn btn-warning px-4" disabled><i class="fa-solid fa-pause"></i></button>';
  body += '        <button id="startBtn" class="btn btn-warning px-4"><i class="fa-solid fa-play"></i></button>';
  body += '      </div>';
  body += '    </div>';
  input_stopwatch.innerHTML = '';
  input_timer.innerHTML = '';
  div_stopwatch.innerHTML = body;
  stopwatch();
}

function createTimeToolkitView() {
  var title = '<span id="ttooltitle">計時工具</span>';
  var body = '<div class="container col-10">';

  // timer
  body += '<div id="input_timer">';
  body += '<div class="input-group text-center mt-5">';
  body += '  <select class="form-select" id="min">';
  min_list.forEach(min => {
      body += '    <option value='+`${min}`+'>'+`${min}`+'</option>';
  });
  body += '  </select>';
  body += '  <span class="input-group-text">:</span>';
  body += '  <select class="form-select" id="sec">';
  sec_list.forEach(sec => {
      body += '    <option value='+`${sec}`+'>'+`${sec}`+'</option>';
  });
  body += '  </select>';
  body += '  <button class="btn btn-warning text-light" type="button" onclick="createTimerView()"><i class="fa-solid fa-stopwatch-20" style="font-size:24px;"></i></button>';
  body += '</div>';

  // stopwatch
  body += '<div id="input_stopwatch">';
  body += '<div class="input-group text-center my-5">';
  body += '  <input type="number" id="min" class="form-control" placeholder="min" aria-label="min" max="59" min="0" step="1" inputmode="numeric" value=00 disabled text-center>';
  body += '  <span class="input-group-text">:</span>';
  body += '  <input type="number" id="sec" class="form-control" placeholder="sec" aria-label="sec" max="59" min="0" step="1" inputmode="numeric" value=00 disabled text-center>';
  body += '  <button class="btn btn-warning text-light" type="button" onclick="createStopwatchView()"><i class="fa-solid fa-stopwatch" style="font-size:24px;"></i></button>';
  body += '</div>';
  body += '</div>';
  body += '</div>';

  body += '</div>';

  body += '<div id="stopwatch"></div>';
  body += '<div id="timer"></div>';

  showInputModal(title,body,'');

}

function createInputHelperBooth() {
  var cinfo = getCommonInfo();
  var body = '';

  if (cinfo && cinfo.booths) {

  var input_booths = cinfo.booths;
  input_booths.gift = {'name':'禮物'};

  body += '<div class="d-flex col flex-column align-items-center">';
  body += '<div class="input-group my-3 m-3">';
  body += '<span class="input-group-text" id="basic-addon1">我負責的攤位</span>';
  body += '  <select class="form-select" id="input_helper_booth">';
  Object.keys(cinfo.booths).forEach(key => {
    body += '    <option value='+`${key}`+'>'+cinfo.booths[key].name+'</option>';
  });
  body += '  </select>';
  body += '</div>';
  body += '</div>';
  }else{
    html += '<span>沒有服務 No Services</span>';
  }

  var footer = '<div class="d-flex col flex-column align-items-center"><button type="button" class="btn btn-lg btn-warning mx-5 px-5 text-center" onclick="return createHelperBoardView();">OK</button></div>';
  showConfirmModal('請輸入',body,footer);
}


function createHelperBoardView() {
  var input_helper_booth = document.getElementById('input_helper_booth');
  if (input_helper_booth) {
    sessionStorage.setItem('helper_booth', input_helper_booth.value);
    confirmModal.hide();
  }
  var cinfo = getCommonInfo();
  var hbooth = getHelperInfo();

  initViews();

  header.innerHTML = getNavHtml_helper();
  footer.innerHTML = getFooterHtml_helper();

  var div = createCustomElement('div', 'container col_11');
  content.appendChild(div);
  div.id = 'mainPage';
  var html = '';

    html += '<div class="container col-11 text-center mt-3 px-1">';

    html += '<button class="btn btn-light bg-white text-warning mx-2" style="height:80px;width:150px;"><h1><i class="fa-solid fa-user-group"></i> '+cinfo.numOfPlayers+'</h1></button>';

    html += '<button class="btn btn-light bg-white text-warning mx-2" style="height:80px;width:150px;"><h1><i class="fa-solid fa-award"></i> '+cinfo.gift.length+'</h1></button>';
  // html += '</div>';
    html += '<br>';

  if (cinfo && cinfo.booths) {

    html += '<div class="text-center mb-2 px-1 py-2">';
    Object.keys(cinfo.booths).forEach(key => {
      
        html += '<button class="btn btn-light bg-white text-muted mx-1 my-1" style="height:80px;width:100px;">'+cinfo.booths[key].name+'<br><h3>'+cinfo.booths[key].count+'</h3></button>';
    });
    html += '</div>';
  }else{
    html += '<span>沒有服務 No Services</span>';
  }

  html += '<br>';
  html += '<div class="col-12 d-flex flex-column align-items-center">';
  html += '<div class="col-11">';
  html += '<button type="button" class="btn btn-warning text-white mx-2 col-3" style="height:70px" onclick="createTimeToolkitView()"><i class="fa-solid fa-stopwatch" style="font-size:36px;"></i></button>';
  if (hbooth) {
    console.log(JSON.stringify(cinfo.booths,0,2));
    html += '<button type="button" class="btn btn-warning text-white mx-2 col-5" style="height:70px" onclick="createScanView()"><i class="fa-solid fa-stamp" style="font-size:28;"></i><br>'+(hbooth=='gift'?'禮物':cinfo.booths[hbooth].name)+'</button>';
  }else{
    html += '<button type="button" class="btn btn-warning text-white mx-2 col-5 disabled" style="height:70px"><i class="fa-solid fa-stamp" style="font-size:28;"></i></button>';
  }
  html += '</div>';
  html += '</div>';


  html += '</div>';
  div.innerHTML = html;
}


function createHelperStartView() {

  initViews();
  setHeaderTitle('h2', '  ');
  var div = createCustomElement('div', 'd-flex flex-column align-items-center mt-5');
  div.id='game';
  var div3 = createCustomElement('div', 'text-center col-8');
 
  div.appendChild(div3);

  var html = '';
  html += '<img class="col-12 col-lg-4 col img-fluid mt-1 mb-1" src="img/img01.png" alt="">';
  html += '<h2 class="font-weight-normal">攤位遊戲 <small><small><small><small><small><span class="badge text-bg-warning">工作人員</span></small></small></small></small></small></h2>';
  html += '<div class="input-group col-11 mt-5">';
  html += '  <input class="form-control align-self-center" type="password" id="input_pw" placeholder="全體密碼">';
  html += '  <button class="btn btn-warning" type="button" id="button-addon2" onclick="return attempt();">GO</button>';
  html += '</div>';
  div3.innerHTML = html;
  content.appendChild(div);

  var helper_link = '';
  helper_link += '<nav class="navbar navbar-expand-lg bg-body-tertiary">';
  helper_link += '  <div class="container-fluid mx-4 my-1">';
  helper_link += '    <div class="container navbar-brand col-12">';
  helper_link += '    <div class="row">';
  helper_link += '      <div class="col text-center"><p><a href="#" class="link-warning link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover" onclick="window.location.href = &#39;index.html&#39;">主頁↗</a></p></div>';
  helper_link += '    </div>';
  helper_link += '    </div>';

  helper_link += '  </div>';
  helper_link += '</nav>';

  footer.innerHTML = helper_link;

}

function createEndGameView() {
  var bonus = (rem_time>0) ? rem_time*100 : 0;
  game_form.score = score+bonus;
  game_form.rem_time = rem_time;
  game_form.tool = game_tools;
  gasSubmitQuiz();

  var title = '';
  var body = '';
  body += '<div class="d-flex col flex-column align-items-center py-5">';
  body += '<h1 class="my-5">你的得分 Your Score:</h1>';
  // body += '<span class="badge text-bg-warning px-5 py-3"><h1 class="display-1"><strong>'+score+'</strong></h1></span>';
  body += '<div id="score-box" style="position: relative; display: inline-block; font-family: sans-serif;"><h1 class="display-1" id="res_score" style="display: inline-block;">'+score+'</h1></div>';
  if (score<=0) {
    title = '<h1>哎呀 Oh no...</h1>';
    playSound('gameover2');
  }else{
    if (rem_time > 0) {
      body += '<div id="bonus"></div>';
    }
    body += '  <div class="rank-box mt-5" style="display: none;" id="rank-box">';
    body += '    <div class="rank-inner">';
    body += '      <span class="rank-label">Rank</span>';
    body += '      <span class="rank-number" data-target="0" id="rank-number">0</span>';
    body += '    </div>';
    body += '  </div>';
    title = '<h1>恭喜 Congratulations!</h1>';
    playSound('toad');
    triggerVictoryConfetti();
  }

  body += '  <div class="spinner-grow text-warning" role="status" id="load_rank" style="display: block;">';
  body += '    <span class="visually-hidden">Loading...</span>';
  body += '  </div>';


  body += '</div>';

  var footer = '<div class="d-flex col flex-column align-items-center"><button type="button" class="btn btn-lg btn-warning mx-5 px-5 text-center disabled" id="goToHomeBtn" onclick="return goToHome();"><h4 class="mb-0">OK</h4></button></div>';

  showResultModal(title, body, footer);

  if (rem_time > 0) {
    setTimeout(() => {
      const bonusEl = document.getElementById('bonus');
      bonusEl.innerHTML = '<span class="badge rounded-pill text-bg-light text-muted my-5"><h4>額外加分 Bonus: +'+bonus+' (+'+rem_time+'s)</h4></span>';
      setTimeout(() => {
        addScore(bonus);
      }, 1000); 
    }, 3000); 
  }
}

function createQuizGameView() {


  if (current_q==-1 && initQuizGame()) {
    initViews();
    shuffle(ans_sequence);

    header.innerHTML = getNavHtml_quiz();


    const display = Object.assign(document.createElement('h1'), { id: 'display', hidden: true});
    const startBtn = Object.assign(document.createElement('button'), { id: 'startBtn', hidden: true});
    const pauseBtn = Object.assign(document.createElement('button'), { id: 'pauseBtn', hidden: true});
    const resetBtn = Object.assign(document.createElement('button'), { id: 'resetBtn', hidden: true});

    const myAudio = Object.assign(document.createElement('audio'), { id: 'myAudio', src: ''});
    const playBtn = Object.assign(document.createElement('button'), { id: 'playBtn', hidden: true});
    playBtn.addEventListener('click', () => {
      myAudio.play();
    });
    footer.append(display);
    footer.append(startBtn);
    footer.append(pauseBtn);
    footer.append(resetBtn);
    footer.append(myAudio);
    footer.append(playBtn);
    timer(game_time.min,game_time.sec);
    startBtn.click();
    playSound('plant');

  }else if (current_q<0) {
    createQuizBoardView();
    return;
  }

  var qinfo = getQuizInfo();

  var q = qinfo.qbank[q_sequence[current_q]];
  var quention = q.question.split(/(?<=^\S+)\s+/);
  var hints = q.hints.split(/(?<=^\S+)\s+/);
  
  var ans = [];
  ans_sequence.forEach(a => {
    var an = q[a].split(/(?<=^\S+)\s+/);
    ans.push(an);
  });
  var g_star = 3 - q.dif;

  var html = '';

  html += '<div class="container col-11 text-center px-5 pt-5">';

  html += '<div class="row">';
  html += '<div class="col mx-5 px-5">';
  html += '<ul class="list-group">';
  html += '  <li class="list-group-item list-group-item-light d-flex justify-content-between align-items-center"><h5>Question '+(current_q+1)+'</h5><h5>';

  for (var i = 0; i < g_star; i++) {
    html += '<i class="fa-solid fa-star text-secondary"></i>';
  }
  for (var i = 0; i < q.dif; i++) {
    html += '<i class="fa-solid fa-star text-warning"></i>';
  }

  html += '</h5></li>';

  html += '  <li class="list-group-item">';
  html += '<div class="row">';
  html += '<div class="col-7 text-start">';
  html += '<div class="m-3">';
  html += '<h2>'+quention[0]+'</h2>';
  html += '<h2>'+(quention[1] ? quention[1] : '')+'</h2>';
  html += '</div>';
  html += '</div>';
  html += '<div class="col-5">';
  html += '<div style="height: 200px;">';
  html += '<div class="alert alert-'+(showHint?'warning':'light')+' w-100 h-100 mb-0" role="alert"><h5><i class="fa-solid fa-lightbulb text-'+(showHint?'warning':'text-muted')+'"></i></h5>';
  html += '<div class="w-100 h0100 text-start">';
  if (showHint) {
    html += '<p>'+hints[0]+'</p><p>'+(hints[1] ? hints[1] : '')+'</p>';
  }
  html += '</div>';
  html += '</div>';
  html += '</div>';
  html += '</div>';
  html += '</div>';
  html += '  </li>';
  html += '</ul>';
  html += '</div>';
  html += '</div>';


  html += '<div class="row mt-5">';
  html += '<div class="col mx-5 px-5">';
  html += '<div class="row">';

  html += '<div class="col-2">';
html += '<button type="button" class="btn btn-'+(game_tools[0]?'warning':'secondary')+' rounded-pill btn-lg text-white m-2 shadow'+(!freezeGameTools&&game_tools[0]?'':' disabled')+'" style="height:100px;width:100px" onclick="return useGameTool(0);"><i class="fa-solid fa-lightbulb" style="font-size:48px;"></i></button><br>';
html += '<button type="button" class="btn btn-'+(game_tools[1]?'warning':'secondary')+' rounded-pill btn-lg text-white m-2 shadow'+(!freezeGameTools&&game_tools[1]?'':' disabled')+'" style="height:100px;width:100px" onclick="return useGameTool(1);"><i class="fa-solid fa-percent" style="font-size:48px;"></i></button><br>';
html += '<button type="button" class="btn btn-'+(game_tools[2]?'warning':'secondary')+' rounded-pill btn-lg text-white m-2 shadow'+(!freezeGameTools&&game_tools[2]?'':' disabled')+'" style="height:100px;width:100px" onclick="return useGameTool(2);"><i class="fa-solid fa-forward" style="font-size:48px;"></i></button>';
  html += '</div>';

  html += '<div class="col-8">';
  html += '<div class="row">';
  html += '<div class="col mb-3">';
  html += '<div role="alert" class="w-100 h-100 shadow-sm alert alert-'+(ans_card_reveal?(ans_sequence[0]=='choice_1'?'success"':(ans_sequence[0]==current_a?'danger"':'secondary"')):(tool_hide_ans.includes(ans_sequence[0])?'secondary"':'warning" onclick="checkAns(&#39;'+ans_sequence[0]+'&#39;)"'))+'><h3><span class="badge rounded-pill text-bg-warning my-2">A</span></h3><h5>'+ans[0][0]+'</h5><h5>'+ans[0][1]+'</h5></div>';
  html += '</div>';
  html += '<div class="col mb-3">';
  html += '<div role="alert" class="w-100 h-100 shadow-sm alert alert-'+(ans_card_reveal?(ans_sequence[1]=='choice_1'?'success"':(ans_sequence[1]==current_a?'danger"':'secondary"')):(tool_hide_ans.includes(ans_sequence[1])?'secondary"':'warning" onclick="checkAns(&#39;'+ans_sequence[1]+'&#39;)"'))+'><h3><span class="badge rounded-pill text-bg-warning my-2">B</span></h3><h5>'+ans[1][0]+'</h5><h5>'+ans[1][1]+'</h5></div>';
  html += '</div>';
  html += '</div>';
  html += '<div class="row">';
  html += '<div class="col mb-5">';
  html += '<div role="alert" class="w-100 h-100 shadow-sm alert alert-'+(ans_card_reveal?(ans_sequence[2]=='choice_1'?'success"':(ans_sequence[2]==current_a?'danger"':'secondary"')):(tool_hide_ans.includes(ans_sequence[2])?'secondary"':'warning" onclick="checkAns(&#39;'+ans_sequence[2]+'&#39;)"'))+'><h3><span class="badge rounded-pill text-bg-warning my-2">C</span></h3><h5>'+ans[2][0]+'</h5><h5>'+ans[2][1]+'</h5></div>';
  html += '</div>';
  html += '<div class="col mb-5">';
  html += '<div role="alert" class="w-100 h-100 shadow-sm alert alert-'+(ans_card_reveal?(ans_sequence[3]=='choice_1'?'success"':(ans_sequence[3]==current_a?'danger"':'secondary"')):(tool_hide_ans.includes(ans_sequence[3])?'secondary"':'warning" onclick="checkAns(&#39;'+ans_sequence[3]+'&#39;)"'))+'><h3><span class="badge rounded-pill text-bg-warning my-2">D</span></h3><h5>'+ans[3][0]+'</h5><h5>'+ans[3][1]+'</h5></div>';
  html += '</div>';
  html += '</div>';
  html += '</div>';

  html += '<div class="col-2">';
html += '<button type="button" class="btn btn-info btn-lg rounded-pill text-white m-2 shadow'+(freezeNextBtn?' disabled':'')+'" style="height:330px;width:100px" onclick="return nextQuest();"><i class="fa-solid fa-caret-right" style="font-size:48px;"></i></button>';
  html += '</div>';

  html += '</div>';
  html += '</div>';
  html += '</div>';

  html += '</div>';
  content.innerHTML = html;
}

function renderLeaderboard(data) {
        const podiumContainer = document.getElementById('podium-container');
        const listContainer = document.getElementById('leaderboard-list');
        
        // Sort highest to lowest
        const sortedData = [...data].sort((a, b) => b.score - a.score);

        // Split Top 3 from the rest
        const top3 = sortedData.slice(0, 3);
        const runnersUp = sortedData.slice(3);

        podiumContainer.innerHTML = '';
        listContainer.innerHTML = '';

        // Arrange podium order visually on desktop: 2nd (Left), 1st (Center), 3rd (Right)
        const podiumOrder = [
            { player: top3[1], rank: 2, orderClass: 'order-2 order-md-1' },
            { player: top3[0], rank: 1, orderClass: 'order-1 order-md-2' },
            { player: top3[2], rank: 3, orderClass: 'order-3 order-md-3' }
        ];

        // Render Top 3 Podium Cards
        podiumOrder.forEach(item => {
            if (!item.player) return;
            const { player, rank, orderClass } = item;
            const initial = player.name.charAt(0).toUpperCase();

            let badgeHTML = '';
            let scoreColor = '';

            if (rank === 1) {
                badgeHTML = `<span class="badge bg-warning text-dark rounded-pill px-3 mb-2 shadow-sm"><i class="bi bi-crown-fill me-1"></i>1ST PLACE</span>`;
                scoreColor = 'text-warning-emphasis';
            } else if (rank === 2) {
                badgeHTML = `<span class="badge bg-secondary rounded-pill px-3 mb-2">2ND PLACE</span>`;
                scoreColor = 'text-secondary';
            } else {
                badgeHTML = `<span class="badge rounded-pill px-3 mb-2 text-white" style="background-color: #d97706;">3RD PLACE</span>`;
                scoreColor = 'text-dark';
            }

            const cardHTML = `
                <div class="col-12 col-md-4 ${orderClass}">
                    <div class="podium-card podium-${rank} p-3 text-center ${rank === 1 ? 'py-4' : ''}">
                        ${badgeHTML}
                        <div class="avatar-${rank} rounded-circle d-flex align-items-center justify-content-center fw-bold mx-auto mb-2">
                            ${initial}
                        </div>
                        <h6 class="fw-bold text-dark text-truncate mb-1" title="${escapeHTML(player.name)}">
                            ${escapeHTML(player.name)}
                        </h6>
                        <div class="score-text fs-5 ${scoreColor}">
                            ${player.score.toLocaleString()} <small class="fs-6 fw-normal text-muted">pts</small>
                        </div>
                    </div>
                </div>
            `;
            podiumContainer.innerHTML += cardHTML;
        });

        // Render 4th Place & Beyond
        runnersUp.forEach((player, index) => {
            const rank = index + 4;
            const initial = player.name.charAt(0).toUpperCase();

            const rowHTML = `
                <div class="player-row d-flex align-items-center justify-content-between p-3 rounded-3">
                    <div class="d-flex align-items-center gap-3">
                        <span class="fw-bold text-muted text-center" style="width: 28px;">#${rank}</span>
                        <div class="rounded-circle bg-light border text-secondary fw-bold d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                            ${initial}
                        </div>
                        <span class="fw-semibold text-dark">${escapeHTML(player.name)}</span>
                    </div>
                    <div class="text-end">
                        <span class="score-text text-primary fs-6">${player.score.toLocaleString()}</span>
                        <span class="text-muted small ms-1">pts</span>
                    </div>
                </div>
            `;
            listContainer.innerHTML += rowHTML;
        });
}


function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[tag]));
}

function createQuizBoardView() {
  var qinfo = getQuizInfo();

  initViews();

  var html = '';
  html += '<div class="container main-container py-5">';
  html += '    <div class="text-center mb-4">';
  html += '        <span class="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-semibold mb-3">';
  html += '            <i class="bi bi-controller me-1"></i> 問答遊戲 QUIZ GAME';
  html += '        </span>';
  html += '        <h2 class="fw-bold text-dark">關於聖誕節，你知道多少？</h2>';
  html += '        <h6 class="fw-bold text-dark">How Much Do You Know About Christmas? </h6>';
  html += '    </div>';
  html += '    <div class="row g-3 align-items-end mb-4" id="podium-container">';
  html += '    </div>';
  html += '    <div class="list-card p-2">';
  html += '        <div id="leaderboard-list" class="scrollable-list">';
  html += '        </div>';
  html += '    </div>';

  html += '<div class="input-group mt-5">';
  html += '  <input class="form-control align-self-center" type="text" id="input_psid" placeholder="Your ID">';
  html += '  <button class="btn btn-warning" type="button" id="button-addon2" onclick="return getQuizPlayer();">GO</button>';
  html += '    </div>';

  html += '</div>';
  content.innerHTML = html;

  const myAudio = Object.assign(document.createElement('audio'), { id: 'myAudio', src: 'sound/pipeline.m4a'});
  const playBtn = Object.assign(document.createElement('button'), { id: 'playBtn', hidden: true});
  playBtn.addEventListener('click', () => {
    myAudio.play();
  });
  footer.append(myAudio);
  footer.append(playBtn);
  // playBtn.click();


    // let gameData = [
    //     { "name": "ShadowSlayer", "score": 9850 },
    //     { "name": "PixelNinja", "score": 12400 },
    //     { "name": "CyberKnight", "score": 15200 },
    //     { "name": "陳小明", "score": 15200 },
    //     { "name": "StarLord_99", "score": 11150 },
    //     { "name": "GlitchHunter", "score": 7300 },
    //     { "name": "OmegaWolf", "score": 13890 },
    //     { "name": "FrostByte", "score": 6950 },
    //     { "name": "SolarFlare", "score": 6400 },
    //     { "name": "NightOwl", "score": 5820 },
    //     { "name": "TurboRex", "score": 5100 }
    // ];
  // console.log(JSON.stringify(qinfo.game_data,0,2));
    renderLeaderboard(qinfo.game_data);

}

function createQuizStartView() {

  initViews();
  setHeaderTitle('h2', '  ');
  var div = createCustomElement('div', 'd-flex flex-column align-items-center mt-5');
  div.id='game';
  var div3 = createCustomElement('div', 'text-center col-8');
 
  div.appendChild(div3);

  var html = '';
  html += '<img class="col-12 col-lg-4 col img-fluid mt-1 mb-1" src="img/img01.png" alt="">';
  html += '<h2 class="font-weight-normal">攤位遊戲 <small><small><small><small><small><span class="badge text-bg-info">Quiz Game</span></small></small></small></small></small></h2>';
  html += '<div class="input-group mt-5">';
  html += '  <input class="form-control align-self-center" type="password" id="input_pw" placeholder="全體密碼">';
  html += '  <button class="btn btn-warning" type="button" id="button-addon2" onclick="return attempt_quiz();">GO</button>';
  html += '</div>';
  div3.innerHTML = html;
  content.appendChild(div);

  var helper_link = '';
  helper_link += '<nav class="navbar navbar-expand-lg bg-body-tertiary">';
  helper_link += '  <div class="container-fluid mx-4 my-1">';
  helper_link += '    <div class="container navbar-brand col-12">';
  helper_link += '    <div class="row">';
  helper_link += '      <div class="col text-center"><p><a href="#" class="link-warning link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover" onclick="window.location.href = &#39;index.html&#39;">主頁↗</a></p></div>';
  helper_link += '    </div>';
  helper_link += '    </div>';

  helper_link += '  </div>';
  helper_link += '</nav>';

  footer.innerHTML = helper_link;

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