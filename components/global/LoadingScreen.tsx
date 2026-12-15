import { useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";

const STEP_COUNT = 6;
const VISIBLE_MS = 2500;

type LoadingScreenProps = {
  onComplete: () => void;
};

type StairsProps = {
  from: "top" | "bottom";
};

function Stairs({ from }: StairsProps) {
  return (
    <div
      className={`loading-screen-stairs loading-screen-stairs-${from}`}
      aria-hidden="true"
    >
      {Array.from({ length: STEP_COUNT }, (_, index) => (
        <motion.span
          key={index}
          className="loading-screen-step"
          style={{ marginLeft: index * 14 }}
          initial={{ opacity: 0, y: from === "top" ? -14 : 14, scaleX: 0.2 }}
          animate={{ opacity: 1, y: 0, scaleX: 1 }}
          transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function LoadingScreen({ onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="loading-screen"
        role="status"
        aria-label="Loading portfolio"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="loading-screen-figure">
          <Stairs from="top" />
          <span className="loading-screen-label">Loading</span>
          <Stairs from="bottom" />
        </div>
      </motion.div>
    </MotionConfig>
  );
}

export default LoadingScreen;
