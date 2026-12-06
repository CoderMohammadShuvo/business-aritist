import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { JourneyId } from "@/data/site";

type Ctx = { journey: JourneyId | null; setJourney: (j: JourneyId) => void };
const JourneyCtx = createContext<Ctx>({ journey: null, setJourney: () => {} });

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [journey, setJ] = useState<JourneyId | null>(null);
  useEffect(() => {
    const v = sessionStorage.getItem("ba-journey");
    if (v) setJ(v as JourneyId);
  }, []);
  const setJourney = (j: JourneyId) => {
    setJ(j);
    sessionStorage.setItem("ba-journey", j);
  };
  return <JourneyCtx.Provider value={{ journey, setJourney }}>{children}</JourneyCtx.Provider>;
}
export const useJourney = () => useContext(JourneyCtx);
