const Lable = ({ htmlFor, children, className }) => {
  return (
    <label className={`text-white ${className}`} htmlFor={htmlFor}>
      {children}
    </label>
  );
};

export default Lable;
