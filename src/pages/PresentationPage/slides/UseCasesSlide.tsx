import { motion } from "motion/react";
import { User, Briefcase, MessageSquare } from "lucide-react";
import { Card } from "../../../app/components/ui/card";

const scenarios = [
  {
    icon: User,
    title: "Менеджер из дома",
    subtitle: "Облачный доступ",
    color: "from-blue-500 to-cyan-500",
    desc: "Проверяет табель своей команды и согласовывает отпуска в офисе и удаленно",
    badge: "🌐",
  },
  {
    icon: MessageSquare,
    title: "Сотрудник через Telegram",
    subtitle: "VPN + мессенджер",
    color: "from-purple-500 to-pink-500",
    desc: "Спрашивает у AI-ассистента про остаток отпускных дней и получает мгновенный ответ",
    badge: "🔒",
  },
  {
    icon: Briefcase,
    title: "HR-отдел в офисе",
    subtitle: "Локальная сеть",
    color: "from-emerald-500 to-green-500",
    desc: "Работает с конфиденциальными данными всех сотрудников в полностью изолированной среде",
    badge: "🏢",
  },
];

export function UseCasesSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Сценарии использования
        </h2>
        <p className="text-xl text-muted-foreground">
          Три режима для разных ситуаций
        </p>
      </motion.div>

      <div className="space-y-6">
        {scenarios.map((scenario, index) => (
          <motion.div
            key={scenario.title}
            initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.15, type: "spring" }}
          >
            <Card className="p-6 hover:shadow-xl transition-all">
              <div className="flex items-start gap-6">
                <div className="shrink-0">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${scenario.color} flex items-center justify-center`}>
                    <scenario.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold">{scenario.title}</h3>
                    <span className="text-2xl">{scenario.badge}</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">
                    {scenario.subtitle}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {scenario.desc}
                  </p>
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
        <Card className="inline-block p-6 bg-muted/50">
          <p className="text-lg">
            <span className="font-semibold text-foreground">Один портал,</span>{" "}
            <span className="text-muted-foreground">три уровня доступа</span>
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
