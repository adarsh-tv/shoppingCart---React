import React, { useState } from 'react';
import Data from '../../Data.json';
import Product from '../components/Product';

const Products = () => {
  const [products] = useState(Data.products);

  return (
    <div className="container mt-5">
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {products.map(p => (
          <div className="col" key={p.id}>
            <Product product={p} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
