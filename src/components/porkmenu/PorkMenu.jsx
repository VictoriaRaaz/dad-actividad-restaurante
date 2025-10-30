import { useState, useEffect } from "react";
import { getPorkMenu } from "../../api/api";
import { OrbitProgress } from "react-loading-indicators";

import MenuItem from "../menuitem/MenuItem";

export default function PorkMenu() {
  const [menu, setMenu] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadMenu() {
      try {
        setIsLoading(true);
        const data = await getPorkMenu();
        setMenu(data);
      } catch (error) {
        console.error("Error al cargar Pork Menu", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadMenu();
  }, []);

  console.log(menu);
  
  if (isLoading) return <OrbitProgress />;

  return (
    <>
      <div className="list">
        {menu.map((item) => (
          <MenuItem 
            key={item.idMeal} 
            item={item} 
            category="Pork" 
            price={8} 
          />
        ))}
      </div>
    </>
  );
}