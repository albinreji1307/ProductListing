 export default function SortSelect({ onSort }) {
  return (
    <select onChange={(e) => onSort(e.target.value)}
    className="sort">
      <option value="">Sort</option>
      <option value="price">Price</option>
      <option value="title">Name (A - Z)</option>
    </select>
  )
}