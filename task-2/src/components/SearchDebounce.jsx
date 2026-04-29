import { useState } from "react";
import useDebounce from "../hooks/useDebounce";

function SearchDebounce() {
  const [search, setSearch] = useState("");
  const debouncedValue = useDebounce(search, 500);
  return (
    <div className="card">
      <h2>Debounce Search</h2>
      <input
        type="text"
        placeholder="Type to search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Typing: {search}</p>
      <p>Debounced Value: {debouncedValue}</p>
    </div>
  );
}

export default SearchDebounce;