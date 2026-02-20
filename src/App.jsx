import { useState } from "react";
import AddForm from "./components/AddForm.jsx";
import ShoppingList from "./components/ShoppingList.jsx";
import './App.css'

export default function App() {
  // Holder hele handlelisten
  const [items, setItems] = useState([
    { id: 1, name: "Monster", quantity: 4, bought: true },
    { id: 2, name: "Sjokolade", quantity: 1, bought: false }
  ]);

  // Legger til ny vare i listen
  function addItem(name, quantity) {
    const newItem = {
      id: Date.now(), // unik id
      name,
      quantity: Number(quantity),
      bought: false
    };
    setItems([newItem, ...items]); // nye varer øverst
  }

  // Huke av vare som kjøpt/ikke kjøpt
  function toggleBought(id) {
    setItems(items.map(item =>
      item.id === id ? { ...item, bought: !item.bought } : item
    ));
  }

  // Oppdaterer antall, men ikke 0 og negative tall
  function updateQuantity(id, newQty) {
    if (newQty < 1) return;
    setItems(items.map(item =>
      item.id === id ? { ...item, quantity: newQty } : item
    ));
  }

  return (
    <main>
      <h1>Handleliste</h1>

      {/* Sender funksjon oppover fra AddForm */}
      <AddForm addItem={addItem} />

      {/* Sender state og funksjoner ned til listen */}
      <ShoppingList
        items={items}
        toggleBought={toggleBought}
        updateQuantity={updateQuantity}
      />
    </main>
  );
}