import React from "react";  
import Product from "./Product"; // Importing the product object from Product.js

function Image() {
    return (
        <img style={{ height: '18rem' }} src={Product.image} />
    )
}

export default Image; 