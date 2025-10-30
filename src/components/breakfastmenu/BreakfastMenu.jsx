import { useState, useEffect } from "react";
import { getBreakfastMenu } from "../../api/api";
import { OrbitProgress } from "react-loading-indicators";

import MenuItem from "../menuitem/MenuItem";

export default function BreakfastMenu() {
  const [menu, setMenu] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadMenu() {
      try {
        setIsLoading(true);
        const data = await getBreakfastMenu();
        setMenu(data);
      } catch (error) {
        console.error("Error al cargar Breakfast Menu", error);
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
            category="Breakfast" 
            price={6} 
          />
        ))}
      </div>
    </>
  );
}