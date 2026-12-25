import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Dropdown = ({ onClick, isOpen, color = "#fff" }) => {
  console.log(isOpen);
  return (
    <button onClick={onClick} className="transition-all duration-200">
      {isOpen ? (
        <IoIosArrowUp color={color} />
      ) : (
        <IoIosArrowDown color={color} />
      )}
    </button>
  );
};

export default Dropdown;
