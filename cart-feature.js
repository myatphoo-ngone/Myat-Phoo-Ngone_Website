const cartCount2 = document.getElementById("cart-count");
cartCount2.style.display = 'none';
if(localStorage.getItem('cart')){
    const parsedCart = JSON.parse(localStorage.getItem('cart'));
    cartCount2.style.display = 'block';
    console.log(parsedCart.length)
    cartCount2.innerText = parsedCart.length;
}