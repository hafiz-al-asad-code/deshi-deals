// function to create div
function createDiv(event) {
  const cardTitle = event.target.parentNode.parentNode.children[1].innerText;
  const cardPrice = event.target.parentNode.parentNode.children[2].innerText;
  const cardImg = event.target.parentNode.parentNode.parentNode.children[0].children[0].src;

  const div = document.createElement('div');
  div.innerHTML = `
    <div class="flex justify-between items-center bg-[#f4f1f1] py-[10px] px-4 rounded-[13px] mb-[27px]">
              <img src="${cardImg}" alt="" class="w-[80px]">
              <div>
                <h1 class="text-xl font-semibold mb-[18px]">${cardTitle}</h1>
                <p class="text-xl text-[#a9a7a7]">${cardPrice}</p>
              </div>
            </div>
  `
  const allCardsParent = document.getElementById('all-cards-parent');

  allCardsParent.appendChild(div);

  let totalQuantity = parseInt(document.getElementById('total-quantity').innerText);
  totalQuantity = totalQuantity + 1;
  console.log(totalQuantity);

  document.getElementById('total-quantity').innerText = totalQuantity;
}

// function to add price
function addPrice(event) {
  const totalPrice = document.getElementById('total-price').innerText;
  const cardPrice = event.target.parentNode.parentNode.children[2].innerText;

  const newTotalPrice = parseInt(cardPrice) + parseInt(totalPrice);

  document.getElementById('total-price').innerText = newTotalPrice;
}


// add to cart feature
// kitchenware
// card 1
document.getElementById('cart-btn-1').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})
// card 2
document.getElementById('cart-btn-2').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})
// card 3
document.getElementById('cart-btn-3').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})

// Sportswear
// card 1
document.getElementById('cart-btn-4').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})
// card 2
document.getElementById('cart-btn-5').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})
// card 3
document.getElementById('cart-btn-6').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})

// Furniture
// card 1
document.getElementById('cart-btn-7').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})
// card 2
document.getElementById('cart-btn-8').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})
// card 3
document.getElementById('cart-btn-9').addEventListener('click', function (event) {

  createDiv(event);

  addPrice(event);
})
