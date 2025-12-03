import { Board } from "./components/Board";
import { Dice } from "./components/Dice";
import { HUD } from "./components/HUD";

const App = () => {
  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div>
          <p className="eyebrow">Prototype</p>
          <h1>Ascend Ludo</h1>
        </div>
        <p className="tagline">Cosmic board experiments in progress.</p>
      </header>

      <main className="app-shell__layout">
        <Board />
        <section className="app-shell__sidebar">
          <Dice />
          <HUD />
        </section>
      </main>
    </div>
  );
};

export default App;
