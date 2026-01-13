
let cart = JSON.parse(localStorage.getItem('cart')||'[]');

function addToCart(p){
  cart.push(p);
  localStorage.setItem('cart',JSON.stringify(cart));
  alert('Produto adicionado!');
}

function renderCheckout(){
  let el=document.getElementById('checkout');
  let total=0;
  let html="<h2>Seu Carrinho</h2>";
  cart.forEach(i=>{html+=`${i.nome} - R$ ${i.preco}<br>`; total+=i.preco;});
  html+=`<h3>Total: R$ ${total.toFixed(2)}</h3>`;
  el.innerHTML=html;
}
