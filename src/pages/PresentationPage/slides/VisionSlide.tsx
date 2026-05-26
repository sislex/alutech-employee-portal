import { motion } from "motion/react";
import { Sparkles, Brain, Shield, Globe, Boxes } from "lucide-react";
import { Card } from "../../../app/components/ui/card";

const features = [
  {
    icon: Boxes,
    title: "Модульность",
    desc: "Каждый модуль — независимый сервис для интеграции в другие проекты",
  },
  {
    icon: Globe,
    title: "Доступность",
    desc: "От смартфона до офисной сети",
  },
  {
    icon: Brain,
    title: "AI внутри",
    desc: "Локальные нейросети без облака",
  },
  {
    icon: Shield,
    title: "Безопасность",
    desc: "Три уровня доступа к данным",
  },
];

export function VisionSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Видение</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">
          Современный корпоративный портал для сотрудников
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Учёт времени, управление расписанием, база знаний предприятия и <br />
          AI-ассистент в единой системе
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Card className="p-6 h-full hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
