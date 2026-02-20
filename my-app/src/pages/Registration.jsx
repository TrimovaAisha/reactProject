import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InputForms from "../components/InputForms";
import Buttons from "../components/Button";

function Registration() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [errorName,setErrorName] = useState("");
  const [errorEmail,setErrorEmail] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    if (name.length < 2 && name.length > 0) {
      setErrorName("Имя меньше 2 букв");
    } else {
      setErrorName("");
    }
    if (!email.includes("@") && email.length > 0) {
      setErrorEmail("Введите правильный email");
    } else {
      setErrorEmail("");
    }
  }, [name, email]);
  function goNext() {
    if (errorName === "" && errorEmail === "" && name && email) {
      navigate("/menu/" + name);
    }
  }
  return (
    <div className="blue">
      <div className="box">
        <h2>Регистрация</h2>
        <InputForms placeholder="Введите имя" value={name} onChange={(e) => setName(e.target.value)}/>
        <p className="error">{errorName}</p>
        <InputForms placeholder="Введите email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        <p className="error">{errorEmail}</p>
        <Buttons text="Зарегистрироваться" onClick={goNext} />
      </div>
    </div>
  );
}
export default Registration;