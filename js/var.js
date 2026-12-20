var gid = '';
var header = document.getElementById('container_header');
var content = document.getElementById('container_content');
var footer = document.getElementById('container_footer');
var nav_icon = 'img/icon01.png';

var min_list = ['00','01','02','03','04','05','06','07','08','09','10'];
var sec_list = ['00','10','20','30','40','50'];

var q_sequence = [];
var num_of_q = -1;
var current_q = -1;
var current_a = '';
var game_tools = [true,true,true];
var ans_sequence = [];
var tool_hide_ans = [];
var freezeNextBtn = true;
var freezeGameTools = false;
var showHint = false;
var score = 0;
var ans_card_reveal = false;
var quiz_on = false;
var rem_time = 0;
var game_time = {'min':1, 'sec':0};
var game_form = {'answers':{}, 'score':0, 'pid':-1, 'rem_time':0, 'name':'', 'tool':[]};
var new_rank = null;