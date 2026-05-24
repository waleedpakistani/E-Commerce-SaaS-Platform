export const InputPassword = ({
  className,
  onChange,
  value,
  placeholder,
  error,
}) => {
  return (
    <div>
      <input
        type="password"
        className={className}
        onChange={onChange}
        value={value}
        placeholder={placeholder}
      />
      {error && (
        <p style={{ color: "red", fontSize: "12px", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
};
