function InputForms({ placeholder,value,onChange }) {
  return (
    <input
    className="input"
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    />
  );
}
export default InputForms;