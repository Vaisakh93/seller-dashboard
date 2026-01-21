import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function ViewProduct() {
  const { id } = useParams();
  const products = useSelector(state => state.product.products);

  const product = products.find(p => p.id === id);

  if (!product) {
    return <h3 className="text-center mt-5">Product not found</h3>;
  }

  return (
    <div className="container mt-5">
      <h3>{product.name}</h3>
      <p><b>Description:</b> {product.description}</p>
      <p><b>Price:</b> ₹{product.price}</p>
      <p><b>Quantity:</b> {product.quantity}</p>
    </div>
  );
}

export default ViewProduct;
