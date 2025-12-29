import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearItems } from "./redux/slice";
import { Link, useNavigate } from "react-router-dom";
function AddCart() {
  const selector = useSelector((state) => state.cart.items);
  const navigate=useNavigate();
  console.log(selector);
  const dispatch = useDispatch();
  const handleClearItem=()=>{
    dispatch(clearItems());
    localStorage.clear();
    navigate('/');
  }
  return (
    <>
      
        <div className="header">
          {
            selector.length>0 ? <button onClick={handleClearItem} style={{backgroundColor:'red',borderRadius:'9px',padding:'9px'}}>
            clear all items
          </button> : null
          }
          <div className="cart">
            <Link to="/cart">
            🛒
            </Link>
            <span className="cart-count">
              {selector.length > 0 ? selector.length : 0}
            </span>
          </div>
        </div>
    </>
  );
}
export default AddCart;
