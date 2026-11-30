
const button=document.querySelector('.menu-btn');
const nav=document.querySelector('.navlinks');
if(button&&nav){button.addEventListener('click',()=>{nav.classList.toggle('open');button.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});}
document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
