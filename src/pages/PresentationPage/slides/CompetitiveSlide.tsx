import { motion } from "motion/react";
import { Zap, Brain, Shield, Smartphone } from "lucide-react";
import { Card } from "../../../app/components/ui/card";
import { AluLogo } from "../components/AluLogo";

const advantages = [
  {
    icon: Brain,
    title: "AI с локальными нейросетями",
    desc: "В то время как конкуренты зависят от облачных API, мы предлагаем полностью автономный AI",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Smartphone,
    title: "Омниканальность",
    desc: "Веб + Telegram + Viber из коробки. Другие системы работают только через веб-интерфейс",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Гибкость развертывания",
    desc: "Три режима безопасности (облако/VPN/локально) — адаптация под любые требования",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: Zap,
    title: "Современный стек",
    desc: "React 18, TypeScript, FSD архитектура — готовность к масштабированию и развитию",
    color: "from-amber-500 to-orange-500",
  },
];

export function CompetitiveSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Конкурентные преимущества
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Что отличает нас от типичных HR-систем
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {advantages.map((advantage, index) => (
          <motion.div
            key={advantage.title}
            initial={{ scale: 0.8, opacity: 0, rotateX: -15 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
          >
            <Card className="p-8 h-full hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="space-y-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${advantage.color} flex items-center justify-center mb-4`}>
                  <advantage.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold">{advantage.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {advantage.desc}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Card className="p-8 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-primary/20">
          <div className="text-center space-y-6">
            <AluLogo className="w-40 h-10 mx-auto opacity-50" />
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
