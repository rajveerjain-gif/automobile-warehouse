import React from 'react'
import ProductCard from './ProductCard';
const Products = () => {
// list of objects
const productsList = [
{ id:1,
imgSrc : "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117" ,
name : "Headphones",
price : 8976,
rating :2 ,
isAvailable : true,
discount:2,
},
{ id:2,
imgSrc:"https://cdn.assets.prezly.com/5b79cc3a-6778-4bc7-a620-346a387dc95d/-/format/auto/aspire-vero_16-03.jpg",
name:"Laptop",
price : 765432,
rating:5,
isAvailable: false,
discount:5,
},
{
id:3,
imgSrc:"https://cdn.mos.cms.futurecdn.net/MjUjNiFhGnbXb9QU78u8Sc.jpg",
name:"Laptop",
price : 765432,
rating:5,
isAvailable: true,
discount:8,
}
];
return (
<div>
<div className="container">
{/* { productsList.map(
(item,index)=>(
<ProductCard product={item} key={item.id} />
)
)} */}
{
productsList.map((item)=>(
<div key={item.id}>
<ProductCard product={item} />
</div>
)
)
}
</div>
</div>
)
}
export default Products