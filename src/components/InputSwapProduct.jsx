export const InputSwapProduct = ({ className, onChange, value }) => {
  return (
    <div>
      <select className={className} value={value} onChange={onChange}>
        <option>Select</option>
        <option>Newest</option>
        <option>Price: Low to High</option>
        <option>Top Rated</option>
      </select>
    </div>
  );
};
