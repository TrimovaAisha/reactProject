import { useParams } from "react-router-dom";
import Cards from "../components/Cards";
import cake from "../assets/cake.jpg";
import donut from "../assets/donut.jpg";
import icecream from "../assets/icecream.jpg";
import cupcake from "../assets/cupcake.jpg";
import brownie from "../assets/brownie.jpg";
import macarons from "../assets/macarons.jpg";
function Menu() {
  const { name } = useParams();
  const desserts = [
    { title:"Пирог",image:cake },
    { title:"Пончик",image:donut },
    { title:"Мороженое",image:icecream },
    { title:"Капкейк",image: cupcake },
    { title:"Брауни",image: brownie },
    { title:"Макароны по флотски",image: macarons },
  ];
  return (
    <div className="menu">
      <h2>Привет, {name}</h2>
      <div className="cards">
        {desserts.map((item,index) => (
          <Cards key={index} title={item.title} image={item.image} />
        ))}
      </div>
    </div>
  );
}
export default Menu;