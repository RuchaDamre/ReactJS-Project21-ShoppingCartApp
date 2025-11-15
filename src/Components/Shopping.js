import React from "react";
import './shopping.css';
import { addtocart, removefromcart } from "./cartSlice";
import { useDispatch, useSelector } from "react-redux";

function Shopping() {

    const [data, setData] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    async function getData() {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        const json = await response.json();
        if (json) {
            setData(json);
        }
        setLoading(false);
    }

    React.useEffect(() => {
        getData();
    }, []);

    return (
        <div className="container">
            {
                loading ? <h3 id="loading">Loading content...</h3> :
                    data.map((value, index) =>
                        <div className="product-container" key={index}>
                            <img src={value.image} alt={value.description} className="image" />
                            <h4 className="price">$ {value.price}</h4>
                            <h5 className="title">{value.title}</h5>
                            <button onClick={cart.some((item) => item.id === value.id) ? () => dispatch(removefromcart(value.id)) : () => dispatch(addtocart(data[index]))}>{cart.some((item) => item.id === value.id) ? "REMOVE FROM CART" : "ADD TO CART"}</button>
                        </div>
                    )
            }
        </div>
    )
}

export default Shopping;