import { motion } from "motion/react";
import { Cloud, Server, ArrowLeftRight, CheckCircle2 } from "lucide-react";
import { Card } from "../../../app/components/ui/card";
import { Badge } from "../../../app/components/ui/badge";

export function AISecuritySlide() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          AI без компромиссов по безопасности
        </h2>
        <p className="text-xl text-muted-foreground">
          Гибкий выбор: облачные или локальные нейросети
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8 h-full border-blue-500/30 bg-blue-500/5">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Cloud className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Облачные API</h3>
                    <p className="text-sm text-muted-foreground">ChatGPT, Claude и др.</p>
                  </div>
                </div>
                <Badge variant="outline" className="shrink-0">Вариант 1</Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-medium text-sm">Быстрый старт</div>
                    <div className="text-xs text-muted-foreground">
                      Не требует инфраструктуры
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-medium text-sm">Топовые модели</div>
                    <div className="text-xs text-muted-foreground">
                      Доступ к GPT-4, Claude Opus
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-medium text-sm">Без обслуживания</div>
                    <div className="text-xs text-muted-foreground">
                      Обновления автоматические
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Учтите:</span> данные передаются провайдеру
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-8 h-full border-emerald-500/30 bg-emerald-500/5">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <Server className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Локальные модели</h3>
                    <p className="text-sm text-muted-foreground">Llama, Mistral, Qwen</p>
                  </div>
                </div>
                <Badge variant="outline" className="shrink-0">Вариант 2</Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-medium text-sm">Полный контроль</div>
                    <div className="text-xs text-muted-foreground">
                      Все данные внутри компании
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-medium text-sm">Работает офлайн</div>
                    <div className="text-xs text-muted-foreground">
                      Не зависит от интернета
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-medium text-sm">Нет API-расходов</div>
                    <div className="text-xs text-muted-foreground">
                      Только своя инфраструктура
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Учтите:</span> требуются сервер и GPU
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
        className="text-center"
      >
        <Card className="inline-block p-6 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <div className="flex items-center gap-4">
            <ArrowLeftRight className="w-8 h-8 text-primary" />
            <div className="text-left">
              <div className="text-lg font-semibold">Гибкий выбор архитектуры</div>
              <div className="text-sm text-muted-foreground mt-1">
                Вы решаете, что важнее: скорость запуска или полный контроль
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
