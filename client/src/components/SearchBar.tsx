type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  department: string;
  onDepartmentChange: (value: string) => void;
  departments: string[];
};

export function SearchBar({
  query,
  onQueryChange,
  department,
  onDepartmentChange,
  departments,
}: Props) {
  return (
    <div className="fmp-searchbar">
      <input
        type="search"
        className="fmp-input"
        placeholder="Search by name, department or cabin..."
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        aria-label="Search professors"
      />
      <select
        className="fmp-select"
        value={department}
        onChange={(event) => onDepartmentChange(event.target.value)}
        aria-label="Filter by department"
      >
        <option value="">All departments</option>
        {departments.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchBar;
