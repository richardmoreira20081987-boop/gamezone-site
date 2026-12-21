document.addEventListener('DOMContentLoaded',()=>{if(window.lucide)lucide.createIcons();
const count=document.getElementById('cart-count'),toast=document.getElementById('toast');let cart=0;
document.querySelectorAll('.add-cart').forEach(btn=>btn.addEventListener('click',()=>{cart++;count.textContent=cart;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1700)}));
document.querySelectorAll('.wish').forEach(btn=>btn.addEventListener('click',()=>{btn.classList.toggle('liked');btn.style.color=btn.classList.contains('liked')?'#ff5a9b':'white'}));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const filter=btn.dataset.filter;document.querySelectorAll('.product-card').forEach(card=>card.style.display=filter==='all'||card.dataset.category===filter?'':'none')}));
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
});