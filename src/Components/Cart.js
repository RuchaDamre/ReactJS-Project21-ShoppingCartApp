import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removefromcart } from "./cartSlice";

function Cart() {

    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    let price = 0;

    cart.map((v) => price = price + v.price);

    return (
        <>
            <section>
                <div className="left-section container">
                    {
                        cart.map((value, index) =>
                            <div className="product-container" key={index}>
                                <img src={value.image} alt={value.description} className="image" />
                                <h4 className="price">$ {value.price}</h4>
                                <h5 className="title">{value.title}</h5>
                                <button onClick={() => dispatch(removefromcart(value.id))}>REMOVE FROM CART</button>
                            </div>
                        )
                    }
                </div>
                <div className="right-section">
                    <h5>Your Cart Summary</h5>
                    <p>Total Item : <span>{cart.length}</span></p>
                    <p>Total Amount : $ <span>{price}</span></p>
                </div>
            </section>
        </>
    )
}

export default Cart;