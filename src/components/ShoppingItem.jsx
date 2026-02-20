export default function ShoppingItem({ item, toggleBought, updateQuantity }) {
  return (
    <li>
      {/* Huket av som kjøpt */} 
      <input
        type="checkbox"
        checked={item.bought}
        onChange={() => toggleBought(item.id)}
      />

      {/* Navn på varen */}  
      <span>{item.name}</span>

      {/* Endre antall */}  
      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
      />
    </li>
  );
}