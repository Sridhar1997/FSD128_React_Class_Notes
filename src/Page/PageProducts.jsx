import React, {useState, useEffect} from "react";
import './PageProducts.css';
import { useNavigate } from "react-router";

function PageProducts()
{

    const [products, setProducts]=useState([])
    const [cart, setCart]=useState([])

    const navigator=useNavigate()

    const handleLogout=()=>{
        navigator("/")
    }

    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then((res)=>res.json())
        .then((data)=>setProducts(data))
        .catch((error)=>console.error("Error Fetching Products", error))
    })

    const addToCart=(product)=>{
        setCart([...cart, product])
    }

    const removeFromCart=(index)=>{
        // const updatedCart=cart.filter((_,i)=>i!==index)
        const updatedCart=[...cart.slice(0,index), ...cart.slice(index+1)]
        setCart(updatedCart)
    }

    const toprice=cart.reduce((total, item)=>total+item.price,0)

    const order=()=>{
        return alert(`Hi Your Order is Done !!!! Your Total Price Amount - RS ${toprice.toFixed(2)}`)
    }

    return(
        <div className="container1">

            <div className="product-section">
                <h1>Products Details</h1>
                <div className="product-container">
                    {
                        products.map((product)=>(
                            <div key={product.id} className="product-card">

                                <img src={product.image} className="product-image"/>
                                <h3 className="product-title">{product.title}</h3>
                                <p className="product-price">{product.price}</p>
                                <button className="add-to-cart" onClick={()=>addToCart(product)}>Add to Cart </button>
                            </div>
                        ))
                    }
                </div>
            </div>

           <div className="cart-section">
            <h2>Shopping Cart</h2>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
            {
                cart.length===0?(<p>Your Cart is Empty...</p>):(
                    <>
                    <ul>
                        {
                            cart.map((item, index)=>(
                                <li key={index}>{item.title} - RS {item.price}
                                <img src={item.image} className="cart-image"/>
                                <button className="remove-btn" onClick={()=>removeFromCart(index)}>Remove</button>
                                </li>

                            ))
                        }
                    </ul>
                    <h3>Total - RS {toprice.toFixed(2)}</h3>
                    <button onClick={()=>order()} className="order-btn">Order</button>

                    </>
                )
            }
            </div> 
        </div>
    )

}
export default PageProducts