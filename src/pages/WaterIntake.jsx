import { useState } from "react";
import waterBg from "../assets/water-bg.png";

function WaterIntake() {
  const [cups, setCups] = useState([]);
  const [drops, setDrops] = useState([]);

  function addCup() {
    const newCup = {
      id: Date.now(),
      filled: false,
    };

    setCups([...cups, newCup]);
  }

  function deleteCup() {
    setCups(cups.slice(0, -1));
  }

  function fillCup() {
    const newDrop = {
      id: Date.now(),
    };

    setDrops((prevDrops) => [...prevDrops, newDrop]);

    setTimeout(() => {
      setDrops((prevDrops) =>
        prevDrops.filter((drop) => drop.id !== newDrop.id)
      );
    }, 1100);

    const firstEmptyCup = cups.find((cup) => cup.filled === false);

    if (!firstEmptyCup) {
      return;
    }

    const updatedCups = cups.map((cup) =>
      cup.id === firstEmptyCup.id ? { ...cup, filled: true } : cup
    );

    setCups(updatedCups);
  }

  const filledCups = cups.filter((cup) => cup.filled).length;

  return (
    <section className="water-page">
      <div className="water-canvas">
        <img className="water-bg-img" src={waterBg} alt="Water Intake" />

        <div className="water-actions">
          <button
            className="water-delete-btn"
            onClick={deleteCup}
            title="Delete cup"
            aria-label="Delete cup"
          ></button>

          <button
            className="water-plus-btn"
            onClick={addCup}
            title="Add cup"
            aria-label="Add cup"
          ></button>
        </div>

        <button
          className="faucet-click-area"
          onClick={fillCup}
          title="Fill cup"
          aria-label="Fill cup"
        ></button>

        {drops.map((drop) => (
          <div className="falling-drop" key={drop.id}></div>
        ))}

        <div className="cups-area">
          {cups.map((cup) => (
            <div className="cup" key={cup.id}>
              <div
                className={cup.filled ? "cup-water filled" : "cup-water"}
              ></div>
            </div>
          ))}
        </div>

        <div className="water-counter">
          {filledCups} / {cups.length} cups
        </div>
      </div>
    </section>
  );
}

export default WaterIntake;