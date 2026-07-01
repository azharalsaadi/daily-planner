import { useState } from "react";
import todoBg from "../assets/todo-bg.png";
import plusIcon from "../assets/plus-icon.png";
import trashIcon from "../assets/trash-icon.png";

const cardStyles = [
  { name: "Red", className: "todo-red" },
  { name: "Blue", className: "todo-blue" },
  { name: "Purple", className: "todo-purple" },
  { name: "Orange", className: "todo-orange" },
  { name: "Green", className: "todo-green" },
  { name: "Pink", className: "todo-pink" },
  { name: "Yellow", className: "todo-yellow" },
  { name: "Teal", className: "todo-teal" },
];

function ToDoList() {
  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const [cards, setCards] = useState([
    {
      id: 1,
      text: "Drink enough water",
      colorName: "Red",
      className: "todo-red",
    },
    {
      id: 2,
      text: "Go for a short walk",
      colorName: "Blue",
      className: "todo-blue",
    },
    {
      id: 3,
      text: "Clean my room",
      colorName: "Purple",
      className: "todo-purple",
    },
    {
      id: 4,
      text: "Spend time with family",
      colorName: "Orange",
      className: "todo-orange",
    },
  ]);

  const [showDeleteMenu, setShowDeleteMenu] = useState(false);

  function addCard() {
    const nextColor = cardStyles[cards.length % cardStyles.length];

    const newCard = {
      id: Date.now(),
      text: "",
      colorName: nextColor.name,
      className: nextColor.className,
    };

    setCards([...cards, newCard]);
  }

  function updateCard(id, value) {
    setCards(
      cards.map((card) =>
        card.id === id ? { ...card, text: value } : card
      )
    );
  }

  function deleteByColor(colorName) {
    const cardsWithSameColor = cards.filter(
      (card) => card.colorName === colorName
    );

    if (cardsWithSameColor.length === 0) return;

    const lastCardWithColor = cardsWithSameColor[cardsWithSameColor.length - 1];

    setCards(cards.filter((card) => card.id !== lastCardWithColor.id));
    setShowDeleteMenu(false);
  }

  const usedColors = [...new Set(cards.map((card) => card.colorName))];

  return (
    <section
      className="todo-page"
      style={{ backgroundImage: `url(${todoBg})` }}
    >
      <div className="today-date">
        <span>Today's Date</span>
        <strong>{today}</strong>
      </div>

      <div className="todo-icons">
        <button onClick={() => setShowDeleteMenu(!showDeleteMenu)}>
          <img src={trashIcon} alt="Delete" />
        </button>

        <button onClick={addCard}>
          <img src={plusIcon} alt="Add" />
        </button>
      </div>

      {showDeleteMenu && (
        <div className="delete-menu">
          <p>Delete card by color:</p>

          {usedColors.map((color) => (
            <button key={color} onClick={() => deleteByColor(color)}>
              {color}
            </button>
          ))}
        </div>
      )}

      <div className="todo-cards">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`todo-card ${card.className}`}
          >
            <div className="number-star">
              {String(index + 1).padStart(2, "0")}
            </div>

            <textarea
              value={card.text}
              onChange={(e) => updateCard(card.id, e.target.value)}
              placeholder="Write your task..."
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ToDoList;