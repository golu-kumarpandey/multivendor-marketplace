const Button = ({ className = "", onClick = null, children }) => {
  return (
    <button
      onClick={onClick}
      className={`py-1 px-3 rounded cursor-pointer bg-red-700 text-white ${className}`}
    >
      {children}
    </button>
  );
};
export default Button;
