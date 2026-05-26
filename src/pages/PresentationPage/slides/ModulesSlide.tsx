import { motion } from "motion/react";
import { User, Calendar, Clock, Users, Building2, Settings, Bot } from "lucide-react";
import { Badge } from "../../../app/components/ui/badge";

const modules = [
  { icon: User, title: "Профиль", desc: "Персональные данные" },
  { icon: Calendar, title: "Расписание", desc: "Календарь и события" },
  { icon: Clock, title: "Табель", desc: "Учет времени" },
  { icon: Users, title: "Отдел", desc: "Коллеги и документы" },
  { icon: Building2, title: "Организация", desc: "Структура компании" },
  { icon: Settings, title: "Настройки", desc: "Персонализация" },
  { icon: Bot, title: "AI-ассистент", desc: "Умный помощник", highlight: true },
];

export function ModulesSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Функциональные модули
        </h2>
        <p className="text-xl text-muted-foreground">
          Все что нужно сотруднику в одном месте
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {modules.map((module, index) => (
          <motion.div
            key={module.title}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.1 + index * 0.08,
              type: "spring",
              stiffness: 200,
            }}
            className={`relative p-6 rounded-lg border-2 transition-all hover:shadow-lg hover:-translate-y-1 ${
              module.highlight
                ? "bg-primary/5 border-primary"
                : "bg-card border-border"
            }`}
          >
            {module.highlight && (
              <Badge className="absolute -top-2 -right-2 bg-primary">
                NEW
              </Badge>
            )}
            <div className="space-y-3 text-center">
              <div
                className={`inline-flex w-12 h-12 rounded-lg items-center justify-center ${
                  module.highlight ? "bg-primary/10" : "bg-muted"
                }`}
              >
                <module.icon
                  className={`w-6 h-6 ${
                    module.highlight ? "text-primary" : "text-foreground"
                  }`}
                />
              </div>
              <div>
                <h3 className="font-semibold">{module.title}</h3>
                <p className="text-sm text-muted-foreground">{module.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
      >
        <Bot className="w-4 h-4 text-primary" />
        <span>AI-ассистент работает со всеми модулями</span>
      </motion.div>
    </div>
  );
}
