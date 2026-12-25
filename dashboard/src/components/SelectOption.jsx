const SelectOption = ({ listValue, className = "" }) => {
  return (
    <div>
      <select
        className={`bg-white py-2 px-3 rounded-sm outline-none cursor-pointer ${className}`}
      >
        {listValue.map((option) => (
          <option value={option.name} key={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectOption;
