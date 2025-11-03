// fsq3XfBDjF1oH4XRuz3XD5wkVFRT5DiO6hL30qn235HjgXw=

// theme change button 

const toggleButton = document.getElementById('drop-btn-toggle');
const darkThemeMenu = document.getElementById('drop-menu');

toggleButton.addEventListener('click', () => {
    if (darkThemeMenu.style.display === 'block') {
        darkThemeMenu.style.display = 'none';
    } else {
        darkThemeMenu.style.display = 'block';
    }
});

// Dark Mode
const lightModeToggle = document.getElementById('light');
const darkModeToggle = document.getElementById('dark');
const body = document.body;

lightModeToggle.addEventListener('click', () => {
    body.classList.add('light');
});

darkModeToggle.addEventListener('click', () => {
    body.classList.remove('light');
});


// navbar scrooly effect

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY >10) {
    navbar.classList.add('scrolled');
    console.log('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// cart box styel 

const cartBox = document.querySelector('.cart');
const cartBtn = document.getElementById('cart-btn');


cartBtn.addEventListener('click', ()=>{
    cartBox.classList.toggle('active');
})

// call DOM load 

document.addEventListener('DOMContentLoaded', loadshop);

function loadshop() {
    loadContent();
}


// shopitem remove 
function loadContent() {
    let removeCartButtons = document.querySelectorAll('.removeCart'); 
    removeCartButtons.forEach((btn) => {
        btn.addEventListener('click', function(){
            let title =this.parentElement.querySelector('.cart-shop-title').innerHTML
            itemList = itemList.filter(element=>element.cartTitle!=title)
            this.parentElement.remove();
            loadContent();
        });
    });

    const clearAllButton = document.getElementById('removeCart');
            clearAllButton.addEventListener('click', () => {
                if (confirm('Are you sure you want to clear the cart?')) {
                    const shopContainer = document.getElementById('cart-content');
                    shopContainer.innerHTML = '';
                    itemList.splice(0, itemList.length);
                    console.log(itemList);
                }
            });
    
            // hide clear btn when cart is empty 
            if (itemList.length > 0) {
                clearAllButton.style.display = 'block'; 
            } else {
                clearAllButton.style.display = 'none'; 
            }
            
    const cartBtn = document.querySelectorAll('.addcart');
            cartBtn.forEach(btn => {
                btn.addEventListener('click', addCart);
            });


    const cartCount = document.querySelector('.cart-count');
        let count = itemList.length;
        cartCount.innerHTML=count;
        if(count==0){
            cartCount.style.display='none';
        }else{
            cartCount.style.display='block';
        }
            
}


//  cart item add 


const addBtn = document.querySelectorAll('.addcart'); 
addBtn.forEach(btn => {
    btn.addEventListener('click', addCart);
});

let itemList = [];

function addCart() {
    let shop = this.parentElement; 

    const imgSection = shop.querySelector('.top-section');
    const computedStyle = window.getComputedStyle(imgSection);
        let cartImg = computedStyle.backgroundImage.replace(/url\(["']?(.+?)["']?\)/, '$1');
        let cartTitle = shop.querySelector('.name').innerHTML;
        let cartLocation = shop.querySelector('.cart-adress').innerHTML;

    let newProduct = {cartTitle,cartLocation};

    if(itemList.find((element)=>element.cartTitle==newProduct.cartTitle)){
        alert('This shop already Added on Cart');
        return;
    }else{
        itemList.push(newProduct);
    }

        let newCartProduct = createCartProduct(cartImg,cartTitle,cartLocation);
        let element = document.createElement('div');

        element.innerHTML= newCartProduct;
        let cartContent = document.querySelector('.cart-content');
        cartContent.append(element);
        
        


        loadContent();
    }

    


        function createCartProduct(cartImg,cartTitle,cartLocation){
            console.log(cartImg,cartTitle,cartLocation);
            return `
                <div class="cart-box">
                    <img src="${cartImg}" alt="shop img">
                    <div class="detail-box">
                        <div class="cart-shop-title">${cartTitle}</div>
                         

                    </div>
                    <i class="bi bi-trash3 removeCart"></i>
                </div>
            `

        }

       

