import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { AluLogo } from "../components/AluLogo";

export function TitleSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto text-center space-y-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className="mb-8"
      >
        <AluLogo className="w-64 h-16 mx-auto" />
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
          Личный кабинет работника
        </h1>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center justify-center gap-2 text-xl text-muted-foreground"
      >
        <Sparkles className="w-5 h-5 text-primary" />
        <span>Корпоративный портал</span>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="pt-8 text-sm text-muted-foreground"
      >
        Май 2026
      </motion.div>
    </div>
  );
}
