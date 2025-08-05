import { useState,useEffect } from "react";



const ShowData=()=>{
    const [products,setProducts] = useState([]);
    useEffect( ()=>{
        fetch("http://localhost:3000/api/products")
        .then(res=> res.json())
        .then(data=> {
            setProducts(data);
        })
        .catch(err=> console.error("Error fetching products:", err));
        
    },[]);
    

    const addToCart = async (product) => {
    const item = {
      productId: product._id,
      quantity: 1,
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((c) => c.productId === item.productId);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push(item);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    try {
      const res = await fetch("http://localhost:3000/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      console.log("Item added to cart:", await res.json());
    } catch (err) {
      console.error("error   ",err.message);
     
    }
  };

    return (
        <div className="Products-container">
            <ul  className="products">
                {
                    products?.map((product)=>(
                        <li key={product._id} data-product-id={product._id} className="product">
                            <img src={`https://images.unsplash.com/photo-1505740420928-5e560c06d30e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D`} alt={product.title}/>
                            <span className="title">{product.title}</span>
                            <span className="price">{product.price}</span>
                            <p>
                                {product.description.slice(0,50)}
                            </p>
                            <button onClick={()=>addToCart(product)}>Add to Cart</button>
                        </li>
                    ))
                }
            </ul>

        </div>
    )

}



export default ShowData;