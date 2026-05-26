import { motion } from "motion/react";
import { Calendar, CheckCircle2 } from "lucide-react";
import { Card } from "../../../app/components/ui/card";
import { Badge } from "../../../app/components/ui/badge";

const roadmap = [
  {
    quarter: "Этап 1",
    badge: "Запуск портала",
    badgeVariant: "default" as const,
    items: [
      "Развертывание веб-портала на сервере",
      "Настройка безопасности и режима доступа",
      "Интеграция с корпоративной авторизацией (SSO)",
      "Базовая настройка интерфейса и брендинг",
    ],
  },
  {
    quarter: "Этап 2",
    badge: "Добавление сотрудников",
    badgeVariant: "secondary" as const,
    items: [
      "Импорт данных сотрудников из существующих систем",
      "Создание личных кабинетов для каждого сотрудника",
      "Настройка прав доступа и ролей",
      "Обучение пользователей и служб поддержки",
    ],
  },
  {
    quarter: "Этап 3",
    badge: "Учет времени",
    badgeVariant: "secondary" as const,
    items: [
      "Подключение СКУД / турникетов для автоматической фиксации",
      "Настройка расписаний и графиков работы",
      "Запуск модуля табеля учета рабочего времени",
      "Интеграция с 1С/SAP для экспорта данных",
    ],
  },
  {
    quarter: "Этап 4",
    badge: "Мобильное приложение",
    badgeVariant: "outline" as const,
    items: [
      "Разработка нативного приложения (iOS/Android)",
      "Интеграция Telegram и Viber ботов",
      "Подключение push-уведомлений",
      "AI-ассистент в мессенджерах",
    ],
  },
];

export function RoadmapSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          План внедрения
        </h2>
        <p className="text-xl text-muted-foreground">
          От запуска портала до мобильного приложения
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {roadmap.map((phase, index) => (
          <motion.div
            key={phase.quarter}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.15 }}
          >
            <Card className="p-6 h-full">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold">{phase.quarter}</h3>
                  </div>
                  <Badge variant={phase.badgeVariant}>{phase.badge}</Badge>
                </div>

                <div className="space-y-2.5">
                  {phase.items.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 + index * 0.15 + i * 0.05 }}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-snug">{item}</span>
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
        <Card className="inline-block p-6 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-xl">🚀</span>
            </div>
            <div className="text-left">
              <div className="font-semibold">Гибкий подход</div>
              <div className="text-sm text-muted-foreground">
                Приоритеты могут меняться в зависимости от обратной связи
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
