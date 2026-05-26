import { motion } from "motion/react";
import { Globe, Lock, Building } from "lucide-react";
import { Card } from "../../../app/components/ui/card";

const modes = [
  {
    icon: Globe,
    emoji: "🌐",
    title: "Полный доступ",
    subtitle: "Облако",
    desc: "Доступ из любой точки мира. Идеально для удаленных сотрудников и руководителей в командировках.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Lock,
    emoji: "🔒",
    title: "Ограниченный",
    subtitle: "VPN для сотрудников",
    desc: "Защищенное соединение через корпоративный VPN. Баланс доступности и безопасности.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Building,
    emoji: "🏢",
    title: "Локальный",
    subtitle: "Изолированная сеть",
    desc: "Полностью автономная работа внутри предприятия. Максимальная защита конфиденциальных данных.",
    color: "from-emerald-500 to-green-500",
  },
];

export function DeploymentModesSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Три режима развертывания
        </h2>
        <p className="text-xl text-muted-foreground">
          Гибкость под требования безопасности предприятия
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {modes.map((mode, index) => (
          <motion.div
            key={mode.title}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.15, type: "spring" }}
          >
            <Card className="p-6 h-full hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="space-y-4">
                <div className="text-4xl mb-2">{mode.emoji}</div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">{mode.title}</h3>
                  <p className="text-sm text-muted-foreground">{mode.subtitle}</p>
                </div>
                <div className={`h-1 w-16 bg-gradient-to-r ${mode.color} rounded-full`} />
                <p className="text-muted-foreground leading-relaxed">{mode.desc}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-center text-muted-foreground"
      >
        Переключение между режимами без изменения кода
      </motion.div>
    </div>
  );
}
