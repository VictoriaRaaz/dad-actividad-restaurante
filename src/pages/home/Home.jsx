import "./Home.css";

import Header from "../../components/header/Header";
import BreakfastMenu from '../../components/breakfastmenu/BreakfastMenu';

function Home() {
  return (
    <>
      <Header />
      <div className="title">
        <h1>Breakfast</h1>
      </div>
      <BreakfastMenu />
    </>
  )
}

export default Home