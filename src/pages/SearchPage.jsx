import { Link, useSearchParams } from "react-router-dom";
import { products } from "../data/data";

function SearchPage() {
  const [params, setParams] = useSearchParams();

  const search = params.get("q") || ""; // get "q" key from SetParams, or ""

  const filteredProducts = search.length
    ? products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase()),
      )
    : [];

  console.log(filteredProducts);

  function handleUseSearch(e) {
    setParams({ q: e.target.value });
  }

  return (
    <div>
      <h1>Search Results</h1>
      <p>Search term (name): {search}</p>
      <input type="text" value={search} onChange={(e) => handleUseSearch(e)} />
      <hr />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredProducts.map((product) => (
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
    </div>
  );
}

export default SearchPage;
