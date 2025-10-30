import "./MenuItem.css";

const MenuItem = ({ item, category, price }) => {
  return (
    <div className="card">
      <img src={item.strMealThumb} alt={item.strMeal} />
      <div className="text" key={item.idMeal}>
        <h3>{item.strMeal}</h3>
        <p><b>Category:</b> {category}</p>
        <p><b>Price:</b> {price}€</p>
      </div>
    </div>
  );
};

export default MenuItem;