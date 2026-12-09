var gid = '';
var header = document.getElementById('container_header');
var content = document.getElementById('container_content');
var footer = document.getElementById('container_footer');
var app_name = 'WE DO in the Workplace';
var nav_icon = 'img/icon01.png';

var cheerUpMsg=[
  // ['ico_compliment.svg', '稱讚 Compliment', '真棒！您做得很好！<br>You’re amazing. You’re doing great!'],
  // ['ico_thanks.svg', '感謝 Gratitude', '謝謝您。多虧了您。辛苦了。<br>"Thank you. It’s all thanks to you. You’ve worked hard."'],
  // ['ico_consideration.svg', '關懷 Consideration', '有什麼我能幫您的嗎？<br>Can I give you a hand with anything?'],
  // ['ico_greeting.svg', '問候 Greeting', '您好。<br>"How are you?"'],
  // ['ico_apology.svg', '道歉 Apology', '對不起，很累了吧？<br>"I’m sorry. It must have been hard on you."'],
  // ['ico_tolerance.svg', '包容 Inclusiveness', '沒關係，可以理解。<br>"It’s okay. I understand."'],
  // ['ico_yield.svg', '謙讓 Concession', '您先請。<br>"Please, after you."'],
  // ['ico_esteem.svg', '尊重 Respect', '想聽聽您的想法。<br>"I’d love to hear more about your thoughts."'],
  // ['ico_cheerup.svg', '支持 Encouragement', '我會為您祈禱(加油)，一切都會好的。<br>"I’ll pray (or root) for you. Everything will go well."'],
  ['ico_compliment.svg', '稱讚 Compliment', '真棒！您做得很好！<br>You’re amazing. You’re doing great!']
];

var min_list = ['00','01','02','03','04','05','06','07','08','09','10'];
var sec_list = ['00','10','20','30','40','50'];