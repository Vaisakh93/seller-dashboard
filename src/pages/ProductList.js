import React, { useEffect } from "react";
import api from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../redux/productSlice";
import { Link } from "react-router-dom";

function ProductList() {
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.token);
  const products = useSelector(state => state.product.products);

  useEffect(() => {
    if (products.length === 0) {
      api.get("/product", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then(res => {
        dispatch(setProducts(res.data));
      });
    }
  }, [dispatch, token, products.length]);

  return (
    <div className="container mt-5">
      <h3>Products</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td>
                <Link className="btn btn-info btn-sm"
                  to={`/product/${p.id}`}>
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
