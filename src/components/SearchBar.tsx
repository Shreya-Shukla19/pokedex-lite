type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

const SearchBar = ({ value, onChange, placeholder = 'Search Pokémon' }: SearchBarProps) => (
  <div className="search-bar">
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label="Search Pokémon"
    />
  </div>
);

export default SearchBar;
