import { motion } from "motion/react";
import { Globe, Lock, Building, Shield } from "lucide-react";
import { Card } from "../../../app/components/ui/card";

const securityLevels = [
  {
    icon: Globe,
    level: "Публичный контур",
    color: "from-blue-500 to-cyan-500",
    features: [
      "Только аутентификация",
      "SSL/TLS шифрование",
      "Rate limiting",
      "DDoS защита",
    ],
  },
  {
    icon: Lock,
    level: "Корпоративный VPN",
    color: "from-amber-500 to-orange-500",
    features: [
      "Полный функционал",
      "Зашифрованный канал",
      "Двухфакторная аутентификация",
      "Аудит всех действий",
    ],
  },
  {
    icon: Building,
    level: "Air-gap локально",
    color: "from-emerald-500 to-green-500",
    features: [
      "100% офлайн",
      "Локальная сеть предприятия",
      "Физическая изоляция",
      "Максимальная защита",
    ],
  },
];

export function SecuritySlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Безопасность: три контура
        </h2>
        <p className="text-xl text-muted-foreground">
          От облака до полной изоляции — выбирайте уровень защиты
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {securityLevels.map((level, index) => (
          <motion.div
            key={level.level}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.15 }}
          >
            <Card className="p-6 h-full hover:shadow-xl transition-all">
              <div className="space-y-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${level.color} flex items-center justify-center mx-auto`}>
                  <level.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-center">{level.level}</h3>
                <div className="space-y-2">
                  {level.features.map((feature, i) => (
                    <motion.div
                      key={feature}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 + index * 0.15 + i * 0.05 }}
                      className="flex items-start gap-2 text-sm"
                    >
                      <Shield className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center"
      >
        <Card className="inline-block p-6 bg-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold">
              Гибкая настройка под политики безопасности предприятия
            </span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
