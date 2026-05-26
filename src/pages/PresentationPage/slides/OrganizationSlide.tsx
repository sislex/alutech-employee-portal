import { motion } from "motion/react";
import { Building2, Users, Search, Network } from "lucide-react";
import { Card } from "../../../app/components/ui/card";

export function OrganizationSlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Организационная структура
        </h2>
        <p className="text-xl text-muted-foreground">
          Отдел + Оргструктура — навигация по компании и поиск коллег
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 h-full">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Мой отдел</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Информация о коллегах, документах и функциях подразделения
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/60" />
                    <div>
                      <div className="font-medium">Петрова А.</div>
                      <div className="text-xs text-muted-foreground">Руководитель</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600" />
                    <div>
                      <div className="font-medium">Сидоров В.</div>
                      <div className="text-xs text-muted-foreground">Разработчик</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 h-full">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Network className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Оргструктура</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Интерактивная диаграмма всей компании
                </p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-muted/50 text-xs text-center">
                    Алютех
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 rounded bg-blue-500/10 text-xs text-center border border-blue-500/20">
                      IT-отдел
                    </div>
                    <div className="p-2 rounded bg-muted/50 text-xs text-center">
                      HR
                    </div>
                    <div className="p-2 rounded bg-muted/50 text-xs text-center">
                      Финансы
                    </div>
                    <div className="p-2 rounded bg-muted/50 text-xs text-center">
                      Продажи
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 h-full">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Search className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Быстрый поиск</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Найдите коллегу за секунды через AI-ассистента или чат-бот
                </p>
                <div className="space-y-2 text-xs">
                  <div className="p-2 rounded bg-primary/10 border border-primary/20">
                    "Кто работает в IT-отделе?"
                  </div>
                  <div className="p-2 rounded bg-primary/10 border border-primary/20">
                    "Найди Марию из бухгалтерии"
                  </div>
                  <div className="p-2 rounded bg-primary/10 border border-primary/20">
                    "Контакты HR-менеджера"
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center text-sm text-muted-foreground"
      >
        Доступ через веб-портал, Telegram и Viber
      </motion.div>
    </div>
  );
}
