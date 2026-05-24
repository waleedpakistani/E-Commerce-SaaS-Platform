export const InputField = ({
  className,
  onChange,
  value,
  placeholder,
  error,
}) => {
  return (
    <div>
      <input
        type="text"
        className={className}
        onChange={onChange}
        value={value}
        placeholder={placeholder}
      />
      {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}
    </div>
  );
};
