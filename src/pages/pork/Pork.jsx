import Header from "../../components/header/Header";

import PorkMenu from '../../components/porkmenu/PorkMenu';

import "./Pork.css";

export default function Pork() {
  return (
    <>
      <Header />
      <div className="pork-title">
        <h1>Pork</h1>
      </div>
      <PorkMenu />
    </>
  )
}