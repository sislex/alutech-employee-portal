import { motion } from "motion/react";
import { User, Mail, Phone, MessageCircle } from "lucide-react";
import { Card } from "../../../app/components/ui/card";

export function ProfileSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Личный кабинет сотрудника
        </h2>
        <p className="text-xl text-muted-foreground">
          Профиль + Настройки — персональная информация всегда под рукой
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8 h-full">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white text-xl font-bold">
                  ИИ
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">Иванов Иван</h3>
                  <p className="text-muted-foreground">Менеджер проекта</p>
                  <div className="text-sm text-muted-foreground mt-1">
                    Табельный №12345
                  </div>
                </div>
              </div>
              <div className="space-y-3 pt-4 border-t">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>ivanov@alutech.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>+375 29 123-45-67</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span>Отдел разработки</span>
                </div>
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
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <MessageCircle className="w-6 h-6 text-primary mt-1" />
              <div className="flex-1">
                <h4 className="font-semibold mb-2">Уведомления через мессенджеры</h4>
                <p className="text-sm text-muted-foreground">
                  Получайте важные обновления о расписании, табеле и событиях
                  прямо в Telegram или Viber
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="space-y-3">
              <h4 className="font-semibold">Режимы доступа:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-muted-foreground">Полный — из любой точки</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-muted-foreground">Через VPN — для сотрудников</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-muted-foreground">Локально — в офисе</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
