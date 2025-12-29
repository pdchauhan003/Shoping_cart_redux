import { createSlice, } from "@reduxjs/toolkit"

const initialState={
    value:0,
    items:localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [],
}
const addToCart=createSlice({
    name:'cart',
    initialState,
    reducers:{
        addItem:(state,action)=>{
            state.items.push(action.payload)
            localStorage.setItem('cart',JSON.stringify(state.items))
        },
        removeItem:(state,action)=>{
            // state.value>0?state.value-=1 : null
            const removeData=state.items.filter((item)=>item.id!==action.payload.id);
            state.items=removeData;
            localStorage.setItem('cart',JSON.stringify(removeData));

        },
        clearItems:(state)=>{
            // state.value=0
            state.items=[];
            
        }
    }
})

export const {addItem,removeItem,clearItems} =addToCart.actions
export default addToCart.reducer;