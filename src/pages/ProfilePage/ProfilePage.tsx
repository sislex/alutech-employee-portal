import { useEffect } from "react";
import { Pencil } from "lucide-react";
import { Button } from "../../app/components/ui/button";
import { Alert, AlertDescription } from "../../app/components/ui/alert";
import { PageTitle } from "../../shared/ui/PageTitle";
import { ProfileView } from "../../features/profile/ProfileView";
import { ProfileForm } from "../../features/profile/ProfileForm";
import { useAppDispatch, useAppSelector } from "../../app/store";
import {
  cancelEdit,
  enterEdit,
  resetSaveStatus,
  saveProfile,
  setValidationErrors,
} from "../../features/profile/userSlice";
import type { Employee } from "../../shared/types";

export function ProfilePage() {
  const dispatch = useAppDispatch();
  const { current, editMode, saveStatus, validationErrors } = useAppSelector((s) => s.user);

  useEffect(() => {
    if (saveStatus === "success") {
      const t = setTimeout(() => dispatch(resetSaveStatus()), 2500);
      return () => clearTimeout(t);
    }
  }, [saveStatus, dispatch]);

  if (!current) return null;

  const handleSubmit = (data: Partial<Employee>) => {
    const errors: Record<string, string> = {};
    if (!data.email || !/.+@.+\..+/.test(data.email)) errors.email = "Введите корректный email";
    if (!data.position) errors.position = "Должность обязательна";
    if (Object.keys(errors).length) {
      dispatch(setValidationErrors(errors));
      return;
    }
    dispatch(saveProfile(data));
  };

  return (
    <div>
      <PageTitle
        title="Мой профиль"
        description="Личная и рабочая информация сотрудника"
        actions={
          !editMode && (
            <Button onClick={() => dispatch(enterEdit())}>
              <Pencil className="h-4 w-4 mr-2" />
              Редактировать
            </Button>
          )
        }
      />

      {saveStatus === "success" && (
        <Alert className="mb-4 border-emerald-500/40 bg-emerald-500/10">
          <AlertDescription>Изменения успешно сохранены.</AlertDescription>
        </Alert>
      )}

      {editMode ? (
        <ProfileForm
          employee={current}
          errors={validationErrors}
          onSubmit={handleSubmit}
          onCancel={() => dispatch(cancelEdit())}
        />
      ) : (
        <ProfileView employee={current} />
      )}
    </div>
  );
}
