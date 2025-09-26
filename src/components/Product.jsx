import React, { useContext } from "react";
import { CartContext } from "../Features/ContextProvider";

const Product = ({ product }) => {
  const { dispatch } = useContext(CartContext);

  return (
    <div className="card h-100 d-flex flex-column">
      {/* Use full-res image for clarity */}
      <img
        src={product.images ? product.images[0] : product.thumbnail}
        className="card-img-top"
        alt={product.title}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">
        <h4 className="card-title">{product.title}</h4>
        <h5>${product.price}</h5>
        <p className="card-text text-truncate" style={{ maxHeight: "50px" }}>
          {product.description}
        </p>
        <div className="mt-auto">
          <button
            className="btn btn-primary w-100"
            onClick={() => dispatch({ type: "Add", product })}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
