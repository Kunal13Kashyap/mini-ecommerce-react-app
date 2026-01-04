import { useEffect, useMemo, useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Filters from "./components/Filters";

function App() {
  const [products, setProducts] = useState([]);

  // ✅ cart persisted in localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : {};
  });

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("none");

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const productsWithStock = data.slice(0, 15).map((item) => ({
          ...item,
          stock: Math.floor(Math.random() * 6),
        }));
        setProducts(productsWithStock);
      });
  }, []);

  // ✅ save cart to localStorage on change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchText) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (sortOrder === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, searchText, selectedCategory, sortOrder]);

  function handleAddToCart(product) {
    setCart((prev) => {
      const existing = prev[product.id];
      if (existing) {
        if (existing.quantity >= product.stock) return prev;
        return {
          ...prev,
          [product.id]: { ...existing, quantity: existing.quantity + 1 },
        };
      }
      return {
        ...prev,
        [product.id]: { product, quantity: 1 },
      };
    });
  }

  function handleIncrease(product) {
    setCart((prev) => {
      const item = prev[product.id];
      if (item.quantity >= product.stock) return prev;
      return {
        ...prev,
        [product.id]: { ...item, quantity: item.quantity + 1 },
      };
    });
  }

  function handleDecrease(product) {
    setCart((prev) => {
      const item = prev[product.id];
      if (item.quantity === 1) {
        const copy = { ...prev };
        delete copy[product.id];
        return copy;
      }
      return {
        ...prev,
        [product.id]: { ...item, quantity: item.quantity - 1 },
      };
    });
  }

  function handleRemove(productId) {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  }

  return (
    <div style={{ padding: "20px", display: "flex", gap: "20px" }}>
      <div style={{ flex: 3 }}>
        <h1>Mini E-Commerce</h1>

        <Filters
          searchText={searchText}
          setSearchText={setSearchText}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          categories={categories}
        />

        <ProductList
          products={filteredProducts}
          onAddToCart={handleAddToCart}
        />
      </div>

      <div style={{ flex: 1 }}>
        <Cart
          cart={cart}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
        />
      </div>
    </div>
  );
}

export default App;