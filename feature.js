const cartCount = document.getElementById("cart-count");

const cartData = [
    {
        name: "FlashLight",
        price: 224.95,
        img: "flashlight4.jpg",
        category: "flashlight"
    },
    {
        name: "FlashLight",
        price: 899,
        img: "flashlight1.jpg",
        category: "flashlight"
    },
    {
        name: "camera",
        price: 369.95,
        img: "camera2.jfif",
        category: "camera"
    },
    {
        name: "flashlight",
        price: 186.95,
        img: "flashlight5.jpg",
        category: "flashlight"
    },
    {
        name: "camera",
        price: 700.95,
        img: "camera5.jpg",
        category: "camera"
    },
    {
        name: "backpack",
        price: 275.99,
        img: "backpack.jpg",
        category: "backpack"
    },
    {
        name: "backpack",
        price: 605.95,
        img: "backpack1.jpg",
        category: "backpack"
    },
    {
        name: "backpack",
        price: 439.95,
        img: "backpack2.jpg",
        category: "backpack"
    },
    {
        name: "backpack",
        price: 429.95,
        img: "backpack3.jpg",
        category: "backpack"
    },
    {
        name: "backpack",
        price: 629.95,
        img: "backpack4.jpg",
        category: "backpack"
    },
    {
        name: "hiking boot",
        price: 88.95,
        img: "sneaker1.jfif",
        category: "shoe"
    },
    {
        name: "hiking shoe",
        price: 232.00,
        img: "sneaker2.jpg",
        category: "shoe"
    },
    {
        name: "hiking shoe",
        price: 223.00,
        img: "sneaker3.jpg",
        category: "shoe"
    },
    {
        name: "camping chair",
        price: 125.95,
        img: "chair1.jpg",
        category: "chair"
    },
    {
        name: "camping chair",
        price: 191.97,
        img: "chair2.jpg",
        category: "chair"
    },
    {
        name: "camping chair",
        price: 261.95,
        img: "chair3.jpg",
        category: "chair"
    },
    {
        name: "camping chair",
        price: 700.99,
        img: "chair4.jpg",
        category: "chair"
    },
    {
        name: "camping chair",
        price: 140.00,
        img: "chair5.jpg",
        category: "chair"
    },
    {
        name: "tent",
        price: 429.95,
        img: "tent1.jpg",
        category: "tent"
    },
    {
        name: "tent",
        price: 731.95,
        img: "tent2.jpg",
        category: "tent"
    },
    {
        name: "tent",
        price: 949.95,
        img: "tent3.jpg",
        category: "tent"
    },
    {
        name: "tent",
        price: 1445.95,
        img: "tent4.jpg",
        category: "tent"
    },
    {
        name: "tent",
        price: 652.93,
        img: "tent5.jpg",
        category: "tent"
    },
    {
        name: "emergency bag",
        price: 49.95,
        img: "emergency1.jpg",
        category: "emergency"
    },
    {
        name: "emergency bag",
        price: 37.00,
        img: "emergency2.jpg",
        category: "emergency"
    },
    {
        name: "emergency bag",
        price: 78.95,
        img: "emergency3.jpg",
        category: "emergency"
    },
    {
        name: "flashlight",
        price: 70.95,
        img: "flashlight1.jpg",
        category: "flashlight"
    },
    {
        name: "flashlight",
        price: 100.93,
        img: "flashlight2.jpg",
        category: "flashlight"
    },
    {
        name: "gas-stove",
        price: 319.95,
        img: "gas-stove1.jpg",
        category: "stove"
    },
    {
        name: "gas-stove",
        price: 289.95,
        img: "gas-stove2.jpg",
        category: "stove"
    },
    {
        name: "gas-stove",
        price: 165.95,
        img: "gas-stove3.jpg",
        category: "stove"
    },
    {
        name: "gas-stove",
        price: 88.95,
        img: "gas-stove4.jpg",
        category: "stove"
    },
    {
        name: "gas-stove",
        price: 164.95,
        img: "gas-stove5.jpg",
        category: "stove"
    }
];

let displayData;
displayData = cartData;
const filter = document.getElementById('filter-btn');
const category = ['all','flashlight','camera','chair','backpack','shoe','stove','tent'];
category.forEach((cat)=>{
    const option = document.createElement('option');
    option.id = cat;
    option.value = cat;
    option.innerText = cat.toUpperCase();
    filter.appendChild(option);

})


const container = document.getElementById('product-container');

let cartArray = [];

function renderDisplay(data){
    container.innerHTML = ''

    console.log(data.length === 0)
    if(data.length === 0){
        container.innerHTML = `
            <h1 style="margin:100px 0; ">No Data to show</h1>
        `
    }

    displayData.forEach((item,index) => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    card.innerHTML = `
        <img src='./assets/img/${item.img}' alt=''/>
        <h3>${item.name.toUpperCase()}</h3>
        <p>$ ${item.price}</p>
        <button id="${item.name}-${item.price}-${index}" class="add-cart-btn">Add to Cart</button>
        
    `
    container.appendChild(card)

    document.getElementById(`${item.name}-${item.price}-${index}`).addEventListener("click",()=>{
        cartArray.push({name: item.name, price: item.price});
        localStorage.setItem("cart",JSON.stringify(cartArray));

        if(cartArray.length > 0){
            cartCount.style.display = 'block';
            cartCount.innerText = cartArray.length
        }
    })

})
}

renderDisplay(displayData)

filter.addEventListener('change', () =>{
    if(filter.value === 'all'){
        displayData = cartData
        renderDisplay(displayData);
        return;
    }
    displayData = cartData.filter((data) => data.category === filter.value);
    renderDisplay(displayData)
})

const searchBar = document.getElementById('search-bar');
searchBar.addEventListener('input', ()=>{
    const keyword = searchBar.value.toLowerCase();

   displayData = cartData.filter((data) => data.name.toLowerCase().startsWith(keyword) )

   renderDisplay(displayData);
})



