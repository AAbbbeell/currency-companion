import { motion } from "framer-motion";

export function PageTitle() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center mb-10"
    >
      <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2 tracking-tight">
        Convert Currency
      </h2>
      <p className="text-muted-foreground">
        Real-time exchange rates, updated every 10 minutes
      </p>
    </motion.div>
  );
}
