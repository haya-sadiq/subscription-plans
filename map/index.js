
const array = [1, 4, 9, 16];

const products = [{title:'t-shirt', price: 400}, {title: 'shirt', price:999}]



const theArrayReactGets = products.map((item)=>`<div>${item.title}</div>`)
console.log(theArrayReactGets)



// Pass a function to map
// const mapped = array.map((el,index)=>console.log(el,index));

// console.log(mapped);
// Expected output: Array [2, 8, 18, 32]

