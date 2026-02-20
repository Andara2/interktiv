import ShoppingItem from "./ShoppingItem.jsx";

export default function ShoppingList({ items, toggleBought, updateQuantity }) {
  return (
    <ul>
      {/* Mapper gjennom alle varer i listen og lager én ShoppingItem per vare */}  
      {items.map(item => (
        <ShoppingItem
          key={item.id}
          item={item}                       // sender vare
          toggleBought={toggleBought}       // funksjon for å huke av som kjøpt
          updateQuantity={updateQuantity}   // funksjon for å endre antall
        />
      ))}
    </ul>
  );
}