import React, { createContext, useContext, useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { AnimatePresence, motion } from "framer-motion";

type Snackbar = {
  id: string;
  message: string;
  type?: "info" | "success" | "error";
};

type SnackbarContextType = {
  showSnackbar: (message: string, type?: Snackbar["type"]) => void;
};

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export const useSnackbar = () => {
  const ctx = useContext(SnackbarContext);
  if (!ctx) throw new Error("useSnackbar must be used within SnackbarProvider");
  return ctx;
};

export const SnackbarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [snackbars, setSnackbars] = useState<Snackbar[]>([]);

  const showSnackbar = useCallback((message: string, type: Snackbar["type"] = "info") => {
    const id = uuidv4();
    setSnackbars((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setSnackbars((prev) => prev.filter((s) => s.id !== id));
    }, 4000); // affiché 4s
  }, []);

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        <AnimatePresence initial={false}>
          {snackbars.map((snack) => (
            <motion.div
              key={snack.id}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 0.3 }}
              layout // pour faire "glisser vers le haut" les autres
              className={`px-4 py-2 rounded shadow-lg text-white font-bold
                ${snack.type === "error" ? "bg-red-500" :
                  snack.type === "success" ? "bg-green-500" :
                  "bg-blue-500"}`}
            >
              {snack.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </SnackbarContext.Provider>
  );
};