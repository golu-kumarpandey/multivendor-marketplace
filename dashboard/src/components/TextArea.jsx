const TextArea = ({
  placeholder,
  rows = 5,
  className,
  name,
  id,
  value,
  onChange,
}) => {
  return (
    <textarea
      placeholder={placeholder}
      rows={rows}
      className={`w-full  px-1 bg-white rounded-sm focus:ring-1 focus:ring-offset-1 focus:ring-blue-600 outline-none ${className}`}
      name={name}
      id={id}
      value={value}
      onChange={onChange}
    />
  );
};

export default TextArea;
