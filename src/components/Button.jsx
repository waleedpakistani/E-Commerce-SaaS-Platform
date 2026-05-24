export const Button = ({ onClick, className = "", icon, text, children }) => {
  return (
    <button onClick={onClick} className={className}>
      {icon && <i className={icon}></i>}
      {children ? children : text}
    </button>
  );
};
