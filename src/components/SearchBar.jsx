function SearchBar({ city, setCity, handleSearch }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search any city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
      />

      <button onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;