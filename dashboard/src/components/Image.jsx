function Image({ className, src }) {
  return (
    <img
      className={`w-full h-full rounded-full  ${className}`}
      src={
        src ||
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
      }
    />
  );
}

export default Image;
