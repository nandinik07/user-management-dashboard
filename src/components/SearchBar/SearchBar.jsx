import './SearchBar.css';

const SearchBar = ({ value, onChange, onFilterClick }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name or email..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="search-input"
      />
      <button className="filter-btn" onClick={onFilterClick}>Filter</button>
    </div>
  );
};

export default SearchBar;