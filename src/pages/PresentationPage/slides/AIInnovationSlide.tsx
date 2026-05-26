import { motion } from "motion/react";
import { Bot, Cpu, Lock, Zap, Brain, MessageSquare } from "lucide-react";
import { Card } from "../../../app/components/ui/card";
import { Badge } from "../../../app/components/ui/badge";

const features = [
  {
    icon: Lock,
    title: "Полная конфиденциальность",
    desc: "Работает без облачных API — все данные остаются внутри компании",
  },
  {
    icon: Zap,
    title: "Мгновенный доступ к данным",
    desc: "Доступ к профилю, расписанию, табелю и оргструктуре в реальном времени",
  },
  {
    icon: MessageSquare,
    title: "Интеграция с мессенджерами",
    desc: "Работает через Telegram, Viber и веб-интерфейс",
  },
];

const examples = [
  "Найди Марию из IT-отдела",
  "Когда у меня следующая смена?",
  "Сколько я отработал на этой неделе?",
  "Покажи мой график на июнь",
  "Кто руководит отделом продаж?",
];

export function AIInnovationSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <Badge className="mb-2 bg-gradient-to-r from-purple-500 to-pink-500">
          Инновация #1
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold">
          AI-ассистент с локальными нейросетями
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Умный помощник, который работает <span className="text-foreground font-semibold">без облачных API</span> —<br />
          полная конфиденциальность корпоративных данных
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Локальные LLM</h3>
                  <p className="text-sm text-muted-foreground">Llama, Mistral, и др.</p>
                </div>
              </div>

              <div className="space-y-3">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center shrink-0">
                      <feature.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{feature.title}</div>
                      <div className="text-xs text-muted-foreground">{feature.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div className="text-sm font-medium text-muted-foreground mb-3">
            Примеры запросов:
          </div>
          {examples.map((example, index) => (
            <motion.div
              key={example}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card className="p-4 hover:shadow-md transition-shadow bg-card/50">
                <div className="flex items-center gap-3">
                  <Bot className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-sm">{example}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="flex items-center justify-center gap-3 p-4 rounded-lg bg-muted/50"
      >
        <Cpu className="w-5 h-5 text-primary" />
        <span className="text-sm">
          <span className="font-semibold">AI без компромиссов:</span> не нужен интернет, не нужны API-ключи
        </span>
      </motion.div>
    </div>
  );
}
