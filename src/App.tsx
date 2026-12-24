// src/App.tsx
import { useState } from "react";
import { WelcomeSection } from "./sections/Welcome/WelcomeSection";
import { SecretGardenSection } from "./sections/SecretGarden/SecretGardenSection";
import { DoorsSection } from "./sections/Doors/DoorsSection";
import { LittleBookSection } from "./sections/LittleBook/LittleBookSection";
import { SpinSection } from "./sections/Spin/SpinSection";
import { SecretSection } from "./sections/Secret/SecretSection";
import { GlobalMenu } from "./components/Navigation/GlobalMenu";
import { PasswordGate } from "./components/Gate/PasswordGate";
import type { Stage } from "./types";
import "./App.css";

const STAGE_BACK: Record<Stage, Stage | null> = {
  welcome: null,
  forest: "welcome",
  doors: "forest",
  book: "doors",
  spin: "doors",
  secret: "welcome",
};

function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [stage, setStage] = useState<Stage>("welcome");

  const goBack = () => {
    const prev = STAGE_BACK[stage];
    if (prev) setStage(prev);
  };

  // Password gate first
  if (!unlocked) {
    return (
      <main className="app-root">
        <PasswordGate onUnlock={() => setUnlocked(true)} />
      </main>
    );
  }

  return (
    <main className="app-root">
      <GlobalMenu
        currentStage={stage}
        onNavigate={setStage}
        showBack={stage !== "welcome"}
        onBack={goBack}
      />

      {stage === "welcome" && (
        <div key="welcome" className="stage">
          <WelcomeSection onEnter={() => setStage("forest")} />
        </div>
      )}

      {stage === "forest" && (
        <div key="forest" className="stage">
          <SecretGardenSection onAllTouched={() => setStage("doors")} />
        </div>
      )}

      {stage === "doors" && (
        <div key="doors" className="stage">
          <DoorsSection
            onOpenBook={() => setStage("book")}
            onOpenSpin={() => setStage("spin")}
          />
        </div>
      )}

      {stage === "book" && (
        <div key="book" className="stage">
          <LittleBookSection onBack={() => setStage("doors")} />
        </div>
      )}

      {stage === "spin" && (
        <div key="spin" className="stage">
          <SpinSection onBack={() => setStage("doors")} />
        </div>
      )}

      {stage === "secret" && (
        <div key="secret" className="stage">
          <SecretSection onBack={() => setStage("welcome")} />
        </div>
      )}
    </main>
  );
}

export default App;