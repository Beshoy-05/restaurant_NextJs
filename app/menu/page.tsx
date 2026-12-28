const menuItems = [
  { name: "Grilled Chicken", price: "180 EGP" },
  { name: "Beef Burger", price: "150 EGP" },
  { name: "Margherita Pizza", price: "140 EGP" },
  { name: "Chicken Pasta", price: "160 EGP" },
  { name: "Caesar Salad", price: "90 EGP" },
];

export default function MenuPage() {
  return (
    <section className="card">
      <h1>Our Menu</h1>
      <ul className="menu-list">
        {menuItems.map((item) => (
          <li key={item.name} className="menu-item">
            <span>{item.name}</span>
            <span className="price">{item.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
