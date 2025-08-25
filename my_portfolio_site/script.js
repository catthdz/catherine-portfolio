(function(){
  const themeBtn=document.querySelector('#theme');
  if(themeBtn){
    themeBtn.addEventListener('click',()=>{
      document.body.classList.toggle('alt');
      localStorage.setItem('theme',document.body.classList.contains('alt')?'alt':'');
    });
  }
  const saved=localStorage.getItem('theme'); if(saved==='alt'){document.body.classList.add('alt');}
  const links=document.querySelectorAll('header.nav a');
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      const id=e.target.getAttribute('id');
      const link=[...links].find(a=>a.getAttribute('href')==='#'+id);
      if(link){ if(e.isIntersecting){links.forEach(x=>x.classList.remove('active'));link.classList.add('active');} }
    });
  },{threshold:.3});
  document.querySelectorAll('section[id]').forEach(s=>obs.observe(s));
})();