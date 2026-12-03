/* 공통: 토스트 · 모달 · 화면 내 탭 · 상위(쉘) 화면 전환 */
(function(){
  var t=document.createElement('div');t.className='toast';document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(t)});
  var tm;
  window.toast=function(msg){t.textContent=msg;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},2400)};
  window.openM=function(id){document.getElementById(id).classList.add('on')};
  window.closeM=function(id){document.getElementById(id).classList.remove('on')};
  document.addEventListener('click',function(e){
    var m=e.target.closest('.modal');
    if(m&&e.target===m)m.classList.remove('on');
    var x=e.target.closest('.modal .x');if(x)x.closest('.modal').classList.remove('on');
  });
  /* 화면 내 페이지 전환: data-go="page" (사이드바·하단탭·버튼 공통) */
  window.go=function(p){
    document.querySelectorAll('[data-page]').forEach(function(s){s.classList.toggle('hide',s.dataset.page!==p)});
    document.querySelectorAll('[data-go]').forEach(function(b){if(b.classList.contains('nav')||b.parentNode.classList.contains('tabbar'))b.classList.toggle('on',b.dataset.go===p)});
    window.scrollTo(0,0);
  };
  document.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b){e.preventDefault();go(b.dataset.go)}});
  /* 쉘의 다른 화면으로 이동 (라이브 입장 등) */
  window.shell=function(v,extra){try{parent.postMessage({sg:v,extra:extra||null},'*')}catch(_){}};
  document.addEventListener('click',function(e){var b=e.target.closest('[data-shell]');if(b){e.preventDefault();shell(b.dataset.shell)}});
  /* 세그먼트 토글 */
  document.addEventListener('click',function(e){var b=e.target.closest('.seg button');if(!b)return;b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)})});
})();
