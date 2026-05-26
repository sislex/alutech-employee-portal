import { useState } from "react";
import { useNavigate } from "react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "../../app/components/ui/button";
import { Input } from "../../app/components/ui/input";
import { Label } from "../../app/components/ui/label";
import { Checkbox } from "../../app/components/ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "../../app/components/ui/alert";
import { Card, CardContent } from "../../app/components/ui/card";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { loginFailure, loginStart, loginSuccess } from "../../features/auth/authSlice";
import { CURRENT_USER_ID } from "../../mock/employees";
import { ThemeToggle } from "../../shared/layout/ThemeToggle";
import { AluLogo } from "../PresentationPage/components/AluLogo";

// Container — talks to Redux. Demo creds: alexey / 12345
export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((s) => s.auth);

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginStart());
    // TODO: Replace with real POST /api/auth/login
    setTimeout(() => {
      if (password === "12345") {
        dispatch(loginSuccess({ userId: CURRENT_USER_ID, rememberMe: remember }));
        navigate("/profile");
      } else {
        dispatch(loginFailure("Неверный пароль. Попробуйте ещё раз."));
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-muted/40 flex flex-col">
      <div className="flex justify-end p-4">
        <ThemeToggle />
      </div>
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-sm">
          <CardContent className="p-8 space-y-6">
            <div className="flex flex-col items-center text-center gap-3">
              <AluLogo className="w-48 h-12" />
              <p className="text-muted-foreground">Личный кабинет работника</p>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertTitle>Ошибка входа</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login">Логин <span className="text-muted-foreground text-xs">(необязательно)</span></Label>
                <Input id="login" value={login} onChange={(e) => setLogin(e.target.value)} placeholder="alexey.rozhnov" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Пароль</Label>
                <Input id="password" type="password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox checked={remember} onCheckedChange={(v) => setRemember(!!v)} />
                  <span>Запомнить меня</span>
                </label>
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => alert("Свяжитесь с IT-отделом для восстановления пароля")}
                >
                  Забыли пароль?
                </button>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Вход..." : "Войти"}
              </Button>
            </form>

            <div className="rounded-md border bg-muted/40 p-3 flex gap-3 items-start">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div className="text-sm text-muted-foreground">
                Используйте корпоративные учётные данные. <br />
                <span className="text-foreground">Демо:</span> пароль <span className="text-foreground">12345</span> (логин необязателен)
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
