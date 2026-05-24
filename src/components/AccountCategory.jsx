export const AccountCategory = ({ className, value, onChange, error }) => {
  return (
    <div>
      <select className={className} onChange={onChange} value={value}>
        <option>Select Account</option>
        <option>Admin</option>
        <option>Seller</option>
        <option>Buyer</option>
      </select>
      {error && (
        <p style={{ color: "red", fontSize: "12px", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
};
