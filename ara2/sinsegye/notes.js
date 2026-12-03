/* 필기 노트 그림 (SVG) — 학생 필기 + 코치 첨삭(빨간 펜) 레이어 */
(function(){
  var HW="'Nanum Pen Script','Gaegu',cursive";
  function paper(w,h){
    var s='<rect width="'+w+'" height="'+h+'" fill="#FFFEF7"/>';
    for(var y=88;y<h-20;y+=34)s+='<line x1="0" y1="'+y+'" x2="'+w+'" y2="'+y+'" stroke="#DCE6F5" stroke-width="1.2"/>';
    s+='<line x1="58" y1="0" x2="58" y2="'+h+'" stroke="#F3B9B9" stroke-width="1.4"/>';
    for(var i=0;i<6;i++)s+='<circle cx="22" cy="'+(80+i*120)+'" r="7" fill="#EEF0F5" stroke="#D5D9E3"/>';
    return s;
  }
  function t(x,y,txt,sz,c,extra){return '<text x="'+x+'" y="'+y+'" font-family="'+HW+'" font-size="'+(sz||27)+'" fill="'+(c||'#2B3550')+'" '+(extra||'')+'>'+txt+'</text>'}
  var RED='#E0352B';
  function pin(n,x,y){return '<g class="an"><circle cx="'+x+'" cy="'+y+'" r="13" fill="'+RED+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="Pretendard Variable,sans-serif">'+n+'</text></g>'}

  window.noteKor=function(withMarks){
    var w=620,h=760,s='<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+paper(w,h);
    s+=t(76,58,'12/2 (화) 국어 문해력 ③ — 긴 글은 문단의 \'역할\'로 읽는다',25,'#1F3A8A');
    s+=t(76,118,'오늘 글: 「청소년 SNS 사용, 제한해야 하나」');
    s+='<rect x="74" y="136" width="456" height="40" rx="8" fill="#FFF2B3" opacity=".7"/>';
    s+=t(84,164,'문단 역할 = 주장 / 근거 / 반론 / 재반박',28,'#7A4A00');
    s+=t(76,220,'① 주장 : 청소년 SNS 사용 시간은 제한해야 한다');
    s+=t(76,254,'② 근거1 : 수면 시간이 줄어든다 (통계)');
    s+=t(76,288,'③ 근거2 : 공부할 때 집중이 끊긴다');
    s+=t(76,322,'④ 반론 : 스스로 조절할 권리가 있다');
    s+=t(76,356,'⑤ 재반박 : 조절이 안 되니까 규칙이 필요');
    s+='<path d="M96 380 q 120 40 260 0" stroke="#2B3550" stroke-width="2" fill="none"/>';
    s+=t(76,424,'→ 글쓴이 입장 : 제한 찬성 (①+⑤)');
    s+=t(76,492,'내 말로 한 줄 :',26,'#1F3A8A');
    s+=t(76,526,'"반대 의견을 먼저 꺼내고 그걸 다시 꺾어서');
    s+=t(76,560,'  자기 주장을 더 세게 만든다"');
    s+=t(76,628,'★ 수행(논설문)에 쓸 것 : 반론-재반박 문단 꼭 넣기',26,'#B4232A');
    if(withMarks){
      s+='<g class="an">';
      s+='<ellipse cx="212" cy="314" rx="146" ry="22" fill="none" stroke="'+RED+'" stroke-width="2.6"/>';
      s+='<path d="M360 318 C 430 322, 440 352, 410 352" stroke="'+RED+'" stroke-width="2.6" fill="none" marker-end="url(#ar)"/>';
      s+='<defs><marker id="ar" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="'+RED+'"/></marker></defs>';
      s+='<path d="M318 264 L 370 264" stroke="'+RED+'" stroke-width="2.6"/>';
      s+=t(380,262,'← 근거 종류!',24,RED);
      s+='<path d="M560 540 l 10 12 l 22 -28" stroke="'+RED+'" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
      s+='</g>';
      s+=pin(1,460,350);s+=pin(2,520,252);s+=pin(3,586,508);
    }
    return s+'</svg>';
  };

  window.noteMat=function(withMarks){
    var w=620,h=760,s='<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+paper(w,h);
    s+=t(76,58,'11/27 (목) 개념수학 ② — 함수는 \'관계\'다',25,'#0E6B3C');
    s+=t(76,118,'x 가 정해지면 y 가 딱 하나 → 함수');
    s+='<g transform="translate(80,140)"><rect width="300" height="96" fill="none" stroke="#2B3550" stroke-width="1.6"/>';
    s+='<line x1="0" y1="48" x2="300" y2="48" stroke="#2B3550" stroke-width="1.4"/><line x1="60" y1="0" x2="60" y2="96" stroke="#2B3550" stroke-width="1.4"/>';
    var xs=['1','2','3','4'],ys=['3','5','7','9'];
    s+=t(22,34,'x',26)+t(22,82,'y',26);
    for(var i=0;i<4;i++){s+=t(84+i*58,34,xs[i],26)+t(84+i*58,82,ys[i],26)}
    s+='</g>';
    s+=t(400,190,'y = 2x + 1',32,'#0E6B3C');
    s+='<g transform="translate(96,280)" stroke="#2B3550" stroke-width="1.6" fill="none">';
    s+='<line x1="0" y1="200" x2="260" y2="200"/><line x1="20" y1="220" x2="20" y2="0"/>';
    s+='<path d="M20 186 L 70 150 L 140 96 L 230 30" stroke="#0E6B3C" stroke-width="2.4"/>';
    [70,140,230].forEach(function(x,i){s+='<line x1="'+x+'" y1="194" x2="'+x+'" y2="206"/>'+'<line x1="'+x+'" y1="200" x2="'+x+'" y2="'+[150,96,30][i]+'" stroke-dasharray="4 5" stroke-width="1"/>'});
    s+='</g>';
    s+=t(160,512,'1',22)+t(230,512,'2',22)+t(320,512,'3',22);
    s+=t(400,330,'기울기 2 = x 가 1 늘면',26);
    s+=t(400,364,'y 는 2 늘어남',26);
    s+=t(76,560,'함수 아님 : x=1 → y=3, y=4 (둘 다!)',26);
    s+=t(76,628,'내 말로 : "자판기 버튼 하나에 음료 하나"',26,'#0E6B3C');
    if(withMarks){
      s+='<g class="an"><path d="M118 492 q 33 -14 66 0 M 236 492 q 45 -16 90 0" stroke="'+RED+'" stroke-width="2.4" fill="none"/>';
      s+=t(340,530,'← 눈금 간격이 달라요 (1칸 ≠ 1칸)',24,RED);
      s+='<path d="M560 616 l 10 12 l 22 -28" stroke="'+RED+'" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
      s+='<ellipse cx="300" cy="552" rx="230" ry="24" fill="none" stroke="'+RED+'" stroke-width="2.6"/></g>';
      s+=pin(1,356,470);s+=pin(2,540,552);s+=pin(3,586,590);
    }
    return s+'</svg>';
  };
})();
