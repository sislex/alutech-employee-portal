import type { Employee } from "../shared/types";

// MOCK: Replace with GET /api/employees when backend is ready.
export const employees: Employee[] = [
  // IT
  {
    id: "u-1",
    fullName: "Алексей Рожнов",
    position: "Frontend Developer",
    email: "alexey.rozhnov@alutech.example",
    personalPhone: "+375 29 000-00-01",
    workPhone: "+375 17 000-00-01",
    birthDate: "1993-06-14",
    employeeNumber: "ALU-1024",
    hireDate: "2024-03-15",
    managerName: "Иван Петров",
    departmentId: "it",
    schedule: "Пн–Пт, 09:00–18:00",
    status: "working",
    workplace: "Минск, офис 3 этаж",
    office: "304",
    emergencyContact: { name: "Анастасия Радвилович", phone: "+375 29 111-22-33", relation: "Супруга" },
  },
  { id: "u-2", fullName: "Иван Петров", position: "Руководитель IT-отдела", email: "ivan.petrov@alutech.example", workPhone: "+375 17 000-00-02", departmentId: "it", status: "working", office: "301" },
  { id: "u-3", fullName: "Мария Соколова", position: "Backend Developer", email: "maria.sokolova@alutech.example", workPhone: "+375 17 000-00-03", departmentId: "it", status: "remote", office: "303", managerName: "Иван Петров" },
  { id: "u-4", fullName: "Дмитрий Лавров", position: "DevOps инженер", email: "dmitry.lavrov@alutech.example", workPhone: "+375 17 000-00-04", departmentId: "it", status: "working", office: "305", managerName: "Иван Петров" },
  { id: "u-5", fullName: "Анна Кравцова", position: "QA инженер", email: "anna.kravtsova@alutech.example", workPhone: "+375 17 000-00-05", departmentId: "it", status: "vacation", office: "302", managerName: "Иван Петров" },

  // Production
  { id: "u-6", fullName: "Сергей Новиков", position: "Руководитель производства", email: "sergey.novikov@alutech.example", workPhone: "+375 17 000-01-01", departmentId: "production", status: "working", office: "101" },
  { id: "u-7", fullName: "Олег Карпов", position: "Мастер смены", email: "oleg.karpov@alutech.example", workPhone: "+375 17 000-01-02", departmentId: "production", status: "working", office: "102", managerName: "Сергей Новиков" },
  { id: "u-8", fullName: "Виктор Семёнов", position: "Оператор линии", email: "viktor.semenov@alutech.example", workPhone: "+375 17 000-01-03", departmentId: "production", status: "working", office: "103", managerName: "Сергей Новиков" },
  { id: "u-9", fullName: "Артём Гончар", position: "Технолог", email: "artem.gonchar@alutech.example", workPhone: "+375 17 000-01-04", departmentId: "production", status: "business_trip", office: "104", managerName: "Сергей Новиков" },
  { id: "u-10", fullName: "Елена Жукова", position: "Инженер ОТК", email: "elena.zhukova@alutech.example", workPhone: "+375 17 000-01-05", departmentId: "production", status: "working", office: "105", managerName: "Сергей Новиков" },
  { id: "u-11", fullName: "Павел Демин", position: "Оператор линии", email: "pavel.demin@alutech.example", workPhone: "+375 17 000-01-06", departmentId: "production", status: "sick", office: "106", managerName: "Сергей Новиков" },

  // Sales
  { id: "u-12", fullName: "Татьяна Орлова", position: "Руководитель продаж", email: "tatiana.orlova@alutech.example", workPhone: "+375 17 000-02-01", departmentId: "sales", status: "working", office: "201" },
  { id: "u-13", fullName: "Никита Зайцев", position: "Менеджер по продажам", email: "nikita.zaytsev@alutech.example", workPhone: "+375 17 000-02-02", departmentId: "sales", status: "working", office: "202", managerName: "Татьяна Орлова" },
  { id: "u-14", fullName: "Ирина Белова", position: "Менеджер по продажам", email: "irina.belova@alutech.example", workPhone: "+375 17 000-02-03", departmentId: "sales", status: "remote", office: "203", managerName: "Татьяна Орлова" },
  { id: "u-15", fullName: "Михаил Громов", position: "Аккаунт-менеджер", email: "mikhail.gromov@alutech.example", workPhone: "+375 17 000-02-04", departmentId: "sales", status: "working", office: "204", managerName: "Татьяна Орлова" },
  { id: "u-16", fullName: "Светлана Радченко", position: "Менеджер по работе с клиентами", email: "svetlana.radchenko@alutech.example", workPhone: "+375 17 000-02-05", departmentId: "sales", status: "working", office: "205", managerName: "Татьяна Орлова" },
  { id: "u-17", fullName: "Юрий Сидоров", position: "Pre-sales инженер", email: "yury.sidorov@alutech.example", workPhone: "+375 17 000-02-06", departmentId: "sales", status: "business_trip", office: "206", managerName: "Татьяна Орлова" },
  { id: "u-18", fullName: "Алина Морозова", position: "Менеджер по продажам", email: "alina.morozova@alutech.example", workPhone: "+375 17 000-02-07", departmentId: "sales", status: "vacation", office: "207", managerName: "Татьяна Орлова" },

  // HR
  { id: "u-19", fullName: "Наталья Власова", position: "Руководитель HR", email: "natalia.vlasova@alutech.example", workPhone: "+375 17 000-03-01", departmentId: "hr", status: "working", office: "401" },
  { id: "u-20", fullName: "Карина Левина", position: "HR-менеджер", email: "karina.levina@alutech.example", workPhone: "+375 17 000-03-02", departmentId: "hr", status: "working", office: "402", managerName: "Наталья Власова" },
  { id: "u-21", fullName: "Андрей Поляков", position: "Рекрутер", email: "andrey.polyakov@alutech.example", workPhone: "+375 17 000-03-03", departmentId: "hr", status: "working", office: "403", managerName: "Наталья Власова" },
  { id: "u-22", fullName: "Ольга Тихонова", position: "Специалист по обучению", email: "olga.tikhonova@alutech.example", workPhone: "+375 17 000-03-04", departmentId: "hr", status: "remote", office: "404", managerName: "Наталья Власова" },
];

export const CURRENT_USER_ID = "u-1";
