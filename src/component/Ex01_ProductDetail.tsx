import React from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <div>
      <p>id:<b>{id}</b></p>
    </div>
  );
};

export default ProductDetail;
