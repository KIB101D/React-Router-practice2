import { useParams } from "react-router-dom";
import { products } from "../data/data";

function ProductDetails() {
  const { productId } = useParams();
  const product = products.find((product) => product.id == productId);
  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.img} style={{ width: "300px" }} />
      <h3>{product.price}$</h3>
      <h4>Product param: {productId}</h4>
    </div>
  );
}

export default ProductDetails;
