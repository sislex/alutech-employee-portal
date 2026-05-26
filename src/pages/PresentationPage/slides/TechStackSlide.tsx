import { motion } from "motion/react";
import { Code2, Layers, Zap, Palette } from "lucide-react";
import { Card } from "../../../app/components/ui/card";
import { Badge } from "../../../app/components/ui/badge";

const stack = [
  {
    category: "Frontend (React)",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    items: ["React 18", "TypeScript", "Tailwind CSS v4"],
  },
  {
    category: "Frontend (Angular)",
    icon: Code2,
    color: "from-red-500 to-rose-500",
    items: ["Angular 18", "TypeScript", "RxJS", "Material UI"],
  },
  {
    category: "State Management",
    icon: Layers,
    color: "from-purple-500 to-pink-500",
    items: ["Redux Toolkit", "RTK Query", "NgRx (Angular)"],
  },
  {
    category: "UI Components",
    icon: Palette,
    color: "from-emerald-500 to-green-500",
    items: ["shadcn/ui", "Radix UI", "Angular Material"],
  },
  {
    category: "AI Ready",
    icon: Zap,
    color: "from-amber-500 to-orange-500",
    items: ["Локальные LLM", "Llama", "Mistral"],
  },
];

const features = [
  "Feature-Sliced Design архитектура",
  "Модульная разработка — каждый модуль независим и может встраиваться в другие продукты",
  "Поддержка React или Angular на выбор",
  "Готовность к локальным нейросетям",
  "Три режима развертывания",
  "Интеграция с мессенджерами",
];

export function TechStackSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Технологический стек
        </h2>
        <p className="text-xl text-muted-foreground">
          React или Angular — выбор за вами
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-4">
        {stack.map((tech, index) => (
          <motion.div
            key={tech.category}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 + index * 0.1 }}
          >
            <Card className="p-6 h-full hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tech.color} flex items-center justify-center`}>
                    <tech.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">{tech.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="p-8 bg-gradient-to-br from-muted/30 to-muted/50">
          <h3 className="text-lg font-semibold mb-4">Ключевые особенности:</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm">{feature}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
