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

function createPlayer() {
  var name = document.getElementById('input_name');
  if (name.value) {
    inputModal.hide();
    gasCreatePlayer(name.value);
  }else{
    alert('請輸入你的名字\nPlease input your name');
  }
}

function attempt() {
  var input_pw = document.getElementById('input_pw');
  if (input_pw.value) {
    confirmModal.hide();
    gasCommon(input_pw.value);
  }else{
    alert('請輸入全體密碼\nPlease input common passcode');
  }
}

function attempt_quiz() {
  var input_pw = document.getElementById('input_pw');
  if (input_pw.value) {
    confirmModal.hide();
    gasQuiz(input_pw.value);
  }else{
    alert('請輸入全體密碼\nPlease input common passcode');
  }
}

function closeTimer() {
  confirmModal.hide();
}

function logout() {
  var userinfo = getUserInfo();
  var cinfo = getCommonInfo();
  sessionStorage.clear();
  window.location.replace(YOUR_REDIRECT_URI);
}

function timer(min, sec) {
    const init_secs = min*60+sec; // Set starting time in seconds

    let timeRemaining = init_secs;
    let timerInterval = null;

    // DOM Elements
    const display = document.getElementById('display');
    const progressBar = document.getElementById('progressBar');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');

    // Format seconds into MM:SS
    function formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    // Update UI text and progress bar
    function updateDisplay() {
      display.textContent = formatTime(timeRemaining);
      const percentage = (timeRemaining / init_secs) * 100;
      progressBar.style.width = `${percentage}%`;

      if (quiz_on) {

        rem_time = timeRemaining;

        if (rem_time==10) {
          progressBar.classList.remove('bg-warning');
          progressBar.classList.add('bg-danger');
          playSound('timeup');
        }

        if (rem_time==0) {
          createEndGameView();
        }

      }
    }

    // Start or Resume the timer
    function startTimer() {
      if (timerInterval !== null) return; // Prevent duplicate intervals

      startBtn.disabled = true;
      pauseBtn.disabled = false;

      timerInterval = setInterval(() => {
        if (timeRemaining > 0) {
          timeRemaining--;
          updateDisplay();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          pauseBtn.disabled = true;
        }
      }, 1000);
    }

    // Pause the timer
    function pauseTimer() {
      clearInterval(timerInterval);
      timerInterval = null;
      startBtn.disabled = false;
      // startBtn.textContent = 'Resume';
      pauseBtn.disabled = true;
    }

    // Reset the timer
    function resetTimer() {
      clearInterval(timerInterval);
      timerInterval = null;
      timeRemaining = init_secs;
      updateDisplay();

      startBtn.disabled = false;
      // startBtn.textContent = 'Start';
      pauseBtn.disabled = true;
    }

    // Event Listeners
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);
}

function stopwatch() {
      let startTime = 0;
    let elapsedMs = 0;
    let timerInterval = null;

    const hmsDisplay = document.getElementById('hmsDisplay');
    const csDisplay = document.getElementById('csDisplay');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');

    function updateDisplay() {
      const totalSeconds = Math.floor(elapsedMs / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const centiseconds = Math.floor((elapsedMs % 1000) / 10);

      hmsDisplay.textContent = [hours, minutes, seconds]
        .map(unit => String(unit).padStart(2, '0'))
        .join(':');

      csDisplay.textContent = `.${String(centiseconds).padStart(2, '0')}`;
    }

    // Start or Resume
    function startTimer() {
      if (timerInterval !== null) return;

      startTime = Date.now() - elapsedMs;
      startBtn.disabled = true;
      pauseBtn.disabled = false;

      timerInterval = setInterval(() => {
        elapsedMs = Date.now() - startTime;
        updateDisplay();
      }, 10);
    }

    // Pause
    function pauseTimer() {
      clearInterval(timerInterval);
      timerInterval = null;

      startBtn.disabled = false;
      // startBtn.textContent = 'Resume';
      pauseBtn.disabled = true;
    }

    // Reset
    function resetTimer() {
      clearInterval(timerInterval);
      timerInterval = null;
      elapsedMs = 0;
      updateDisplay();

      startBtn.disabled = false;
      // startBtn.textContent = 'Start';
      pauseBtn.disabled = true;
    }

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);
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
    var pinfo = JSON.parse(data);
    return pinfo;    
  }

}

function getCommonInfo() {
  
  var data = sessionStorage.getItem('cinfo');
  if (data == null) {
    return null;
  }else{
    var cinfo = JSON.parse(data);
    return cinfo;    
  }

}

function getQuizInfo() {
  
  var data = sessionStorage.getItem('qinfo');
  if (data == null) {
    return null;
  }else{
    var qinfo = JSON.parse(data);
    return qinfo;    
  }

}

function getHelperInfo() {
  
  var data = sessionStorage.getItem('helper_booth');
  if (data == null) {
    return null;
  }else{
    var booth = data;
    return booth;    
  }

}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function initQuizGame() {
  var pinfo = getPlayerInfo();
  var qinfo = getQuizInfo();
  qinfo.qbank = pinfo.qbank;
  sessionStorage.setItem('qinfo', JSON.stringify(qinfo));


  if (qinfo) {
    q_sequence = Object.keys(qinfo.qbank);
    shuffle(q_sequence);
    num_of_q = q_sequence.length;
    current_q = 0;
    current_a = '';
    game_tools = [true,true,true];
    ans_sequence = ['choice_1','choice_2','choice_3','choice_4'];
    tool_hide_ans = [];
    shuffle(tool_hide_ans);
    tool_hide_ans.pop();
    freezeNextBtn = true;
    freezeGameTools = false;
    showHint = false;
    score = 0;
    ans_card_reveal = false;
    rem_time = 0;
    game_form = {'answers':{}, 'score':0, 'pid':pinfo.pid, 'rem_time':0, 'name':pinfo.name, 'tool':game_tools};
    new_rank = null;

    return true;
  }

  alert('No Quiz Data!');
  return false;
}

function nextQuest() {
  current_q++;
  if (current_q==num_of_q) {
    const pauseBtn = document.getElementById('pauseBtn');
    pauseBtn.click();
    createEndGameView();
  }else{
    showHint = false;
    ans_card_reveal = false;
    freezeNextBtn = true;
    freezeGameTools = false;
    shuffle(ans_sequence);
    createQuizGameView();
  }
}

function useGameTool(ind) {
  game_tools[ind] = false;
  playSound('fungus');
  switch (ind) {
    case 0:
      showHint = true;
      createQuizGameView();
      break;
    case 1:
      tool_hide_ans = ['choice_2','choice_3','choice_4'];
      shuffle(tool_hide_ans);
      tool_hide_ans.pop();
      createQuizGameView();
      tool_hide_ans = [];
      break;
    case 2:
      nextQuest();
      break;
    default:
  }
}

function checkAns(choice) {
  current_a = choice;
  game_form.answers[q_sequence[current_q]] = current_a;
  var qinfo = getQuizInfo();
  var q = qinfo.qbank[q_sequence[current_q]];
  if (current_a == 'choice_1') {
    score += (100 * q.dif);
    freezeNextBtn = false;
    playSound('coin');
  }else{
    score -= 100;
    playSound('gameover1');
    triggerWindyLeaves();
  }
  const score_ele = document.getElementById('score');
  score_ele.innerHTML = score;

  ans_card_reveal = true;
  showHint = true;
  freezeGameTools = true;
  createQuizGameView();
}

function playSound(s) {
  const myAudio = document.getElementById('myAudio');
  const playBtn = document.getElementById('playBtn');
  myAudio.src = 'sound/'+s+'.m4a';
  playBtn.click();
}

function goToHome() {
  current_q=-1;
  resultModal.hide();
  createQuizBoardView();
}



function getQuizPlayer() {
  var psid = document.getElementById('input_psid');
  if (psid.value) {
    inputModal.hide();
    gasGetPid(psid.value);
  }else{
    alert('請輸入你的ID\nPlease input your ID');
  }
}


function addScore(points) {
    score += points;

    const scoreEl = document.getElementById('res_score');
    scoreEl.innerHTML = score;

    // 1. Pop & flash the main score
  scoreEl.animate([
    { transform: 'scale(1.4)', color: '#2ecc71' },
    { transform: 'scale(1)', color: '#000000' } // Change to '#ffffff' if your background is dark
  ], { duration: 250, easing: 'ease-out' });

    // 2. Spawn & float "+points" text
    const pop = document.createElement('h1');
    pop.textContent = `+${points}`;
    pop.style.cssText = 'position:absolute; left:100%; top:0; margin-left:8px; color:#2ecc71; pointer-events:none;';
    document.getElementById('score-box').appendChild(pop);

    pop.animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-25px)' }
    ], { duration: 600, easing: 'ease-out' }).onfinish = () => pop.remove();


}



function getScanData(data) {
  var hbooth = getHelperInfo();
  if (hbooth) {
    const dataStr = window.atob(data);
    const params = new URLSearchParams(dataStr);
    const obj = Object.fromEntries(params);
    switch (obj.act) {
    case 'collect':
      if (hbooth == 'gift') {
        createErrorView('請前往攤位區');
      }else{
        var code = obj.c;
        gasStamp(code);      
      }
      break;
    case 'gift':
      if (hbooth == 'gift') {
        var code = obj.c;
        gasGift(decodeForm(code));
      }else{
        createErrorView('請前往禮物區');
      }
      break;
    default:
      // Code runs if no cases match
    }
  }else{
    createErrorView('沒有負責的攤位');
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
        createErrorView(data.error_msg);
      }
    }
    off();
  });
}

function gasCommon(code) {
  on();
  confirmModal.hide();
  var url = GAS_URL+'?action=common&code='+code;
  $.getJSON(url, function(data) {
    if (data !== null) {
      if (data.status=='0') {
        var res = data.res;
        res.code = code;
        sessionStorage.setItem('cinfo', JSON.stringify(res));
        // console.log(JSON.stringify(res,0,2));
        // oauth2SignIn()
        if (getHelperInfo()) {
          createHelperBoardView();
        }else{
          createInputHelperBooth();
        }
        
      }else{
        createErrorView(data.error_msg);
      }
    }
    off();
  });
}

function gasQuiz(code) {
  on();
  confirmModal.hide();
  var url = GAS_URL+'?action=common_quiz&code='+code;
  $.getJSON(url, function(data) {
    if (data !== null) {
      if (data.status=='0') {
        quiz_on = true;
        var res = data.res;
        res.code = code;
        sessionStorage.setItem('qinfo', JSON.stringify(res));
        const portraitQuery = window.matchMedia("(orientation: portrait)");
        checkOrientation(portraitQuery);
        createQuizBoardView();
      }else{
        createErrorView(data.error_msg);
        logout();
      }
    }
    off();
  });
}

async function gasStamp(code) {
  var content = code;
  on();
  var bid = getHelperInfo();

  const payload = {
    action: 'stamp',
    pid: content,
    bid: bid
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
        createSuccessView();
      }else{
        createErrorView(data.error_msg);
      }
    }
    off();
  } catch (error) {
    console.error('Failed to read response:', error);
  }
}

async function gasGift(code) {
  var content = code;
  on();
  var bid = getHelperInfo();

  const payload = {
    action: 'gift',
    pid: content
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
        createSuccessView();
      }else{
        createErrorView(data.error_msg);
      }
    }
    off();
  } catch (error) {
    console.error('Failed to read response:', error);
  }
}

async function gasGetPid(code) {
  on();

  const payload = {
    action: 'getPid',
    id: code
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
        createQuizGameView();
      }else{
        createErrorView(data.error_msg);
      }
    }
    off();
  } catch (error) {
    console.error('Failed to read response:', error);
  }
}

async function gasSubmitQuiz(code) {
  const payload = game_form;
  payload.action = 'submitQuiz';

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
        var qinfo = getQuizInfo();
        qinfo.game_data = data.res.games_data;
        sessionStorage.setItem('qinfo', JSON.stringify(qinfo));
        var pinfo = getPlayerInfo();

        const goToHomeBtn = document.getElementById('goToHomeBtn');
        goToHomeBtn.classList.remove('disabled');
        const load_rank = document.getElementById('load_rank');
        load_rank.style.display = 'none';
        if (score>0) { 
          var new_data = qinfo.game_data;
          var targetPid = pinfo.pid;

          // Sort highest to lowest
          const sortedData = [...new_data].sort((a, b) => b.score - a.score);
          const rank = sortedData.findIndex(item => item.pid === targetPid);
          const rank_value = (Number(rank)+1);
          const rank_str = rank_value.toString();

          const rank_box = document.getElementById('rank-box');
          rank_box.style.display = 'block';
          const rankEl = document.querySelector('.rank-number');
          rankEl.setAttribute("data-target", rank_str);
          const target = +rankEl.getAttribute('data-target');
          const duration = 1000;
          const stepTime = Math.max(Math.floor(duration / target), 20);
          // playSound('flag');
          
          let current = 0;
          const timer = setInterval(() => {
            current += Math.ceil(target / (duration / stepTime));
            if (current >= target) {
              rankEl.textContent = `#${target}`;
              clearInterval(timer);
            } else {
              rankEl.textContent = `#${current}`;
            }
          }, stepTime);
        }

      }else{
        createErrorView(data.error_msg);
      }
    }
  } catch (error) {
    console.error('Failed to read response:', error);
  }
}

async function gasLogin(access_token) {
  
  const payload = {
    action: 'login',
    token: access_token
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
          window.history.pushState({}, document.title, "?");
          sessionStorage.setItem('userinfo', JSON.stringify(data.res));
          sessionStorage.setItem('access_token', access_token);
          createHelperBoardView();
          off();
        }else if (data.error_code=='106') {
          alert('No access. 您需要存取權限。');
          logout();
        }else{
          alert('Timeout, please login again. 已逾時，請重新登入');
          logout();
        }
      }

  } catch (error) {
    console.error('Failed to read response:', error);
  }
}