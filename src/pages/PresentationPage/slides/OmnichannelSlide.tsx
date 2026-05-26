import { motion } from "motion/react";
import { Globe, MessageCircle, Send, Smartphone } from "lucide-react";
import { Card } from "../../../app/components/ui/card";
import { Badge } from "../../../app/components/ui/badge";

const channels = [
  {
    name: "Веб-портал",
    icon: Globe,
    color: "from-blue-500 to-cyan-500",
    desc: "Полнофункциональный интерфейс",
  },
  {
    name: "Telegram",
    icon: Send,
    color: "from-blue-400 to-blue-600",
    desc: "Бот для быстрых запросов",
  },
  {
    name: "Viber",
    icon: MessageCircle,
    color: "from-purple-500 to-purple-600",
    desc: "Уведомления и команды",
  },
  {
    name: "Мобильное приложение",
    icon: Smartphone,
    color: "from-emerald-500 to-green-500",
    desc: "Нативный опыт (в планах)",
  },
];

export function OmnichannelSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <Badge className="mb-2 bg-gradient-to-r from-blue-500 to-purple-500">
          Инновация #2
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold">
          Омниканальный доступ
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Один backend — все платформы<br />
          Работайте там, где удобно
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {channels.map((channel, index) => (
          <motion.div
            key={channel.name}
            initial={{ scale: 0.8, opacity: 0, rotateY: -20 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
          >
            <Card className="p-6 h-full hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${channel.color} flex items-center justify-center`}>
                    <channel.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{channel.name}</h3>
                    <p className="text-sm text-muted-foreground">{channel.desc}</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="space-y-4"
      >
        <Card className="p-8 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1 Backend</div>
              <div className="text-sm text-muted-foreground">Единый API для всех каналов</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Доступ в любое время</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">Sync</div>
              <div className="text-sm text-muted-foreground">Синхронизация между устройствами</div>
            </div>
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-sm text-muted-foreground"
      >
        WhatsApp, Slack и другие мессенджеры — легко добавить
      </motion.div>
    </div>
  );
}
