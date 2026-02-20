import { useState } from "react";

function Cards({title,image }) {
  const [show,setShow]=useState(false);
  return (
    <div className="card">
      <h3>{title}</h3>
      <img src={image} alt={title} />
      <button onClick={() => setShow(true)}>НАЖМИИИ НА МЕНЯ</button>
      {show && <p>Бекболат агай лучший</p>}
    </div>
  );
}
export default Cards;