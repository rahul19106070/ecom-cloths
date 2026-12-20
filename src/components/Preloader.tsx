import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const PRELOADER_KEY = "maison_noir_intro_seen";

const Preloader = () => {
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem(PRELOADER_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!loading) return;
    try {
      sessionStorage.setItem(PRELOADER_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold">
              MAISON NOIR
            </h1>
            <div className="mt-6 w-48 h-0.5 mx-auto bg-secondary overflow-hidden rounded">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-1/2 bg-gradient-gold"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
