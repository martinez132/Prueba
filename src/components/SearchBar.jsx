export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="border px-2 py-1 mb-2 w-full"
      placeholder="Search by title..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
}