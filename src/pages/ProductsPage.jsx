import { Link } from "react-router-dom";
import { products } from "../data/data";

function ProductsPage() {
  return (
    <>
      <h1>All products</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product) => (
          <Link
            to={`/details/${product.id}`}
            key={product.id}
            style={{ position: "relative", flex: "1 1 250px" }}
          >
            <img src={product.img} style={{ width: "300px" }} />
            <h3>{product.name}</h3>
            <p>{product.price}$</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default ProductsPage;
