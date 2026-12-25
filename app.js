document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}));
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const n=document.getElementById('niche');
if(n){const d=document.getElementById('day'),$=id=>document.getElementById(id);
const calc=()=>{const o=n.selectedOptions[0],m=d.value*30,k=Math.round(m/o.dataset.c),l=Math.round(k*o.dataset.r);
$('dv').textContent=d.value;$('m').textContent='$'+m;$('k').textContent='~'+k;$('l').textContent='~'+l;
$('send').href='https://wa.me/77776738722?text='+encodeURIComponent(`Здравствуйте, Асылан! Ниша: ${n.value}. Бюджет: $${d.value} в день.`)};
n.onchange=d.oninput=calc;calc()}
