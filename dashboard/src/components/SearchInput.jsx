const SearchInput = ({
  readonly = false,
  onChange,
  value,
  placeholder = "search",
  type,
  onClick,
  className,
  id,
  name,
  min = 0,
}) => {
  return (
    <input
      className={`py-1 rounded-sm px-2 outline-none focus:ring focus:ring-offset-1 focus:ring-blue-700 bg-white  ${className}`}
      placeholder={placeholder}
      value={value}
      type={type}
      onChange={onChange}
      readOnly={readonly}
      onClick={onClick}
      id={id}
      name={name}
      min={min}
    />
  );
};

export default SearchInput;
