import { motion } from "framer-motion";

export const CompletionBanner = () => {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-20 w-100 bg-primary border-3 border-emerald-500 text-white p-4 rounded-xl"
    >
      Workout Completed 🎉
    </motion.div>
  );
};
