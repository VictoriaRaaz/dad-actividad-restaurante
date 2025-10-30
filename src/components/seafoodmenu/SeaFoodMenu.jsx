import { useState, useEffect } from "react";
import { getSeafoodMenu } from "../../api/api";
import { OrbitProgress } from "react-loading-indicators";
import MenuItem from "../menuitem/MenuItem";

export default function SeaFoodMenu() {
  const [menu, setMenu] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadMenu() {
      try {
        setIsLoading(true);
        const data = await getSeafoodMenu();
        setMenu(data);
      } catch (error) {
        console.error("Error al cargar SeaFood Menu", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadMenu();
  }, []);

  console.log(menu);
  
  if (isLoading) return <OrbitProgress/>;

  return (
    <>
      <div className="list">
        {menu.map((item) => (
          <MenuItem 
            key={item.idMeal} 
            item={item} 
            category="SeaFood" 
            price={12} 
          />
        ))}
      </div>
    </>
  );
}