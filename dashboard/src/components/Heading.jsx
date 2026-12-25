const Heading = ({ children, className }) => {
  return (
    <h1 className={`text-white text-xl font-semibold ${className}`}>
      {children}
    </h1>
  );
};

export default Heading;
