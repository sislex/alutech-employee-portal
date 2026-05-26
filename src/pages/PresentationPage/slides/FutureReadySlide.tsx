import { motion } from "motion/react";
import { Rocket, FolderOpen, FileText, MessageSquare, BarChart3, CheckCircle2 } from "lucide-react";
import { Card } from "../../../app/components/ui/card";
import { AluLogo } from "../components/AluLogo";

const nextSteps = [
  "Запуск пилотного проекта с тестовой группой сотрудников",
  "Сбор обратной связи и адаптация под потребности",
  "Масштабирование на всю компанию",
];

const plannedServices = [
  {
    icon: FolderOpen,
    title: "Хранение документов",
    desc: "Корпоративное хранилище с версионированием, правами доступа и полнотекстовым поиском",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: FileText,
    title: "Документы по шаблону",
    desc: "Автоматическое создание справок, заявлений и отчетов — заполните форму, система сгенерирует документ",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: MessageSquare,
    title: "Корпоративный чат",
    desc: "Групповые чаты отделов, личные переписки, файлообмен — все внутри портала",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: BarChart3,
    title: "Метрики и аналитика",
    desc: "Дашборды для менеджеров и HR: производительность, посещаемость, распределение нагрузки",
    color: "from-amber-500 to-orange-500",
  },
];

export function FutureReadySlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center space-y-4"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/60 mb-4">
          <Rocket className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">
          Следующие шаги и расширение
        </h2>
      </motion.div>


      <div className="space-y-4">
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-2xl font-bold text-center"
        >
          Планируемые сервисы
        </motion.h3>
        <div className="grid md:grid-cols-2 gap-4">
          {plannedServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold">{service.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-center space-y-6 pt-4"
      >
        <div className="flex flex-col items-center gap-4">
          <p className="text-lg text-muted-foreground">
            Спасибо за внимание! Готов ответить на вопросы.
          </p>
          <AluLogo className="w-48 h-12 opacity-60" />
        </div>
      </motion.div>
    </div>
  );
}
