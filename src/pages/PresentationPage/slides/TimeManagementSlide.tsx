import { motion } from "motion/react";
import { Calendar, Clock, TrendingUp, MessageSquare } from "lucide-react";
import { Card } from "../../../app/components/ui/card";

export function TimeManagementSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Управление рабочим временем
        </h2>
        <p className="text-xl text-muted-foreground">
          Расписание + Табель — полный контроль времени и задач
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8 h-full">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Расписание</h3>
                  <p className="text-sm text-muted-foreground">Календарь событий</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-sm">Рабочая смена</span>
                  </div>
                  <span className="text-xs text-muted-foreground">9:00 - 18:00</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm">Отпуск</span>
                  </div>
                  <span className="text-xs text-muted-foreground">01-10 июня</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="text-sm">Совещание</span>
                  </div>
                  <span className="text-xs text-muted-foreground">14:00</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-8 h-full">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Табель учета</h3>
                  <p className="text-sm text-muted-foreground">Контроль времени</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-2xl font-bold text-emerald-500">8.5ч</div>
                  <div className="text-xs text-muted-foreground mt-1">Сегодня</div>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="text-2xl font-bold text-blue-500">42ч</div>
                  <div className="text-xs text-muted-foreground mt-1">Неделя</div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm">Аналитика посещаемости</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
      >
        <MessageSquare className="w-4 h-4 text-primary" />
        <span>Уведомления о сменах через Telegram/Viber</span>
      </motion.div>
    </div>
  );
}
