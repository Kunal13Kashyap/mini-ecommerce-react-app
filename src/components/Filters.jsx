function Filters({
  searchText,
  setSearchText,
  selectedCategory,
  setSelectedCategory,
  sortOrder,
  setSortOrder,
  categories,
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search products..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{ marginRight: "10px" }}
      >
        <option value="all">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        style={{ marginRight: "10px" }}
      >
        <option value="none">Sort by Price</option>
        <option value="low-high">Low → High</option>
        <option value="high-low">High → Low</option>
      </select>

      <button
        onClick={() => {
          setSearchText("");
          setSelectedCategory("all");
          setSortOrder("none");
        }}
      >
        Clear Filters
      </button>
    </div>
  );
}

export default Filters;