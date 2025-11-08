

const products =[
    {name: "iphone 14" ,brand: "Apple" , category: "Mobile", price: 37000 ,instock: true , rating: 4.8},
    {name: "Galaxy S24" ,brand: "Samsung" , category: "Mobile", price: 33000 ,instock: false , rating: 4.6},
    {name: "MacBook Air" ,brand: "Apple" , category: "Laptop", price: 52000 ,instock: true , rating: 4.9},
    {name: "HP Pavilion " ,brand: "HP" , category: "Laptop", price: 27000 ,instock: true , rating: 4.3},
    {name: "Dell XPS" ,brand: "Dell" , category: "Laptop", price: 45000 ,instock: false , rating: 4.5},
    {name: "Airpods pro" ,brand: "Apple" , category: "Accessories", price: 8000 ,instock: true , rating: 4.7},
    {name: "Galaxy Buds" ,brand: "Samsung" , category: "Accessories", price: 6000 ,instock: true , rating: 4.4},
    {name: "Apple Watch" ,brand: "Apple" , category: "Smart Watch", price: 18000 ,instock: false , rating: 4.8},
    {name: "Fitbit Charge 6" ,brand: "Fitbit" , category: "Smart Watch", price: 9000 ,instock: true , rating: 4.2}
]

let laptopFilter = products.filter(product => product.category ==="Laptop");
let Appleinstock = products.filter (product => product.brand ==="Apple" && product.instock);
let cheepinstock = products.filter (product => product.price < 10000 && product.instock);

function print (title , arr) {
    console.log (`${title}`)
    arr.forEach(product => {
        console.log (`🔶${product.name} 🔸${product.brand} 🔹${product.category} ⭐${product.rating}\n`)
    });
}
print ("🟢 منتجات اللاب توب" ,laptopFilter ) 
print ("✅APPLE المنتجات المتاحة من ماركة " , Appleinstock)
print ("🟪المنتجات الارخص من 10000 جنيه " , cheepinstock)

let totalPrice = products.reduce((acc, product) => {
        if (product.instock) {
        return acc + product.price;
        }
        return acc;
    }, 0);

let moreRating = products.reduce((max, product) => {
    return product.rating > max.rating ? product : max;

});


let productNames = products.map(product => product.name).join(" , ")

console.log (`✅المنتج الاعلى تقييما \n 🔶name: ${moreRating.name}\n 🔶Brand: ${moreRating.brand} \n 🔶price: ${moreRating.price} \n ⭐${moreRating.rating}`)

console.log (`🟢اجمالى اسعار المنتجات المتوفرة \n\n💰${totalPrice}`)
console.log (`✅products name \n\n[ ${productNames} ]`)
