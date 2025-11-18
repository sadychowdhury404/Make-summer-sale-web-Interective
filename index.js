//NORMAL PRACTISE WAY
// function firstCard(){
//     const name=document.getElementById("first-card-name").innerText
//     const price=document.getElementById("first-card-price").innerText
//     console.log(name,price)

// }

// function secondCard(){
//     const name=document.getElementById("second-card-name").innerText
//     const price=document.getElementById("second-card-price").innerText
//     console.log(name,price)
// }
// function thirdCard(){
//     const name=document.getElementById("third-card-name").innerText
//     const price=document.getElementById("third-card-price").innerText
//     console.log(name,price)
// }

//THE BEST WAY OF PRACTISE

  let totalprice=0
  let discountPrice=0
  let displayEl=document.getElementById("display")
  let totalPriceEl=document.getElementById("totalPrice")
  let discountEl=document.getElementById("discount")
  let totalEl=document.getElementById("total")

function getUniversalData(card){
    const name=card.dataset.name
   const price=parseInt(card.dataset.price)
 
   totalprice+=price
    console.log(name,price)
    console.log("Totalprice",totalprice)

    let li=document.createElement("li")
    li.classList.add("list-decimal")
    li.innerText=name
    displayEl.appendChild(li)

    totalPriceEl.innerText=totalprice
    totalEl.innerText=totalprice
}

function clickAndGet(){
  let inputEl=document.getElementById("inputId").value
  console.log(inputEl)
  discountPrice=parseInt(totalprice*inputEl/100)
  discountEl.innerText=discountPrice
  totalEl.innerText=totalprice-discountPrice
  // console.log(totalEl)
}