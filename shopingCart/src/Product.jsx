import React, { useEffect } from "react";
// import smartwatch from './images/smartwatch.jpg'
// import bluetoothSpeaker from './images/bluetoothSpeaker.jpg'
// import headphone from './images/headphone.jpg'
import { addItem, removeItem} from "./redux/slice";
import { useDispatch, useSelector } from "react-redux";
import {fetchProduct} from './redux/productSlice'

function Product() {
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(fetchProduct())
    },[dispatch]);
    const selectorProducts=useSelector((state)=>state.products.items)
    console.log(selectorProducts)

    const selectorCart=useSelector((state)=>state.cart.items);
    console.log(selectorCart)
  return (
    <>
      <h1 className="title">Products</h1>
        <div className="product-container">
        {
        selectorProducts.map((i) => (
          <div className="product-card" key={i.id}>
            <img src={i.thumbnail} alt={i.title} />
            <h3>{i.title}</h3>
            <p>{i.brand}</p>
            <p className="price">${i.price}</p>
            <p>ratting :{i.rating}</p>
            {
                selectorCart.find((cartItem)=> cartItem.id === i.id) ? <button onClick={()=>dispatch(removeItem(i))} style={{backgroundColor:'red'}} className="btn">Remove Item</button>
                : <button className="btn" onClick={()=>dispatch(addItem(i))}>Add To Cart</button>
            }
          </div>
          ))
        }
        </div>
    </>
  );
}
export default Product;
