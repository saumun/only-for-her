// src/App.tsx
import { useState, useEffect, useRef, useCallback } from "react";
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

const STAGE_TITLES: Record<Stage, string> = {
  welcome: "Welcome",
  forest: "Forest",
  doors: "Two Doors",
  book: "Storybook",
  spin: "Spin Wheel",
  secret: "Secret Room",
};

function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [stage, setStage] = useState<Stage>("welcome");
  const stageRef = useRef<Stage>("welcome");
  const isInternalPop = useRef(false);

  // Keep ref in sync
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  // ============================================
  // HISTORY TRAP — intercept browser back/swipe
  // ============================================
  useEffect(() => {
    if (!unlocked) return;

    // Push initial entry so there's always something to "go back" to
    window.history.pushState({ stage: stageRef.current, tanbin: true }, "");

    const handlePopState = (event: PopStateEvent) => {
      // If pop was triggered by our own navigation, ignore
      if (isInternalPop.current) {
        isInternalPop.current = false;
        return;
      }

      const current = stageRef.current;
      const prevStage = STAGE_BACK[current];

      if (prevStage) {
        // Stay inside the website — go to previous stage
        setStage(prevStage);
        // Push a new state so we stay trapped
        window.history.pushState({ stage: prevStage, tanbin: true }, "");
      } else {
        // At welcome — push state again to prevent exit
        // (Optionally show a hint to confirm exit)
        window.history.pushState({ stage: "welcome", tanbin: true }, "");
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [unlocked]);

  // When user navigates via our own buttons, push a history entry
  const navigateTo = useCallback((next: Stage) => {
    isInternalPop.current = true;
    setStage(next);
    try {
      window.history.pushState({ stage: next, tanbin: true }, "");
    } catch {
      /* ignore */
    }
  }, []);

  const goBack = useCallback(() => {
    const current = stageRef.current;
    const prev = STAGE_BACK[current];
    if (!prev) return;
    isInternalPop.current = true;
    setStage(prev);
    try {
      window.history.pushState({ stage: prev, tanbin: true }, "");
    } catch {
      /* ignore */
    }
  }, []);

  // Update document title per stage
  useEffect(() => {
    document.title = `${STAGE_TITLES[stage]} · Tanbin's Little World`;
  }, [stage]);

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
        onNavigate={navigateTo}
        showBack={stage !== "welcome"}
        onBack={goBack}
      />

      {stage === "welcome" && (
        <div key="welcome" className="stage">
          <WelcomeSection onEnter={() => navigateTo("forest")} />
        </div>
      )}

      {stage === "forest" && (
        <div key="forest" className="stage">
          <SecretGardenSection onAllTouched={() => navigateTo("doors")} />
        </div>
      )}

      {stage === "doors" && (
        <div key="doors" className="stage">
          <DoorsSection
            onOpenBook={() => navigateTo("book")}
            onOpenSpin={() => navigateTo("spin")}
          />
        </div>
      )}

      {stage === "book" && (
        <div key="book" className="stage">
          <LittleBookSection onBack={goBack} />
        </div>
      )}

      {stage === "spin" && (
        <div key="spin" className="stage">
          <SpinSection onBack={goBack} />
        </div>
      )}

      {stage === "secret" && (
        <div key="secret" className="stage">
          <SecretSection onBack={goBack} />
        </div>
      )}
    </main>
  );
}

export default App;