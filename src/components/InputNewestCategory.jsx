export const InputNewestCategory = ({ className, onChange, value }) => {
  return (
    <div>
      <select className={className} onChange={onChange} value={value}>
        <option>Newest</option>
        <option>Price: low to High</option>
        <option>Top Rated</option>
      </select>
    </div>
  );
};
