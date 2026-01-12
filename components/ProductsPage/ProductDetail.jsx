import React from "react";

const ProductDetail = ({ category, tab }) => {
  return (
    <div>
      <h1>{category}</h1>
      <p>{tab}</p>
    </div>
  );
};

export default ProductDetail;
