import Header from "../../components/header/Header";
import SeaFoodMenu from "../../components/seafoodmenu/SeaFoodMenu";

import "./Seafood.css";

export default function SeaFood() {
  return (
    <>
      <Header />
      <div className="seafood-title">
        <h1>Seafood</h1>
      </div>
      <SeaFoodMenu />
    </>
  )
}