import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { InputMask } from "@react-input/mask";
import Modal from "./Modal";

interface FormProps {
  selectedCount: number;
}

// Типизация данных формы
interface FormData {
  FIO: string;
  tel: string;
  company: string;
  post: string;
  email: string;
  questions?: string;
}

// Тип для ошибки сервера
interface ServerError {
  success: boolean;
  message: string;
}

export default function Form({ selectedCount }: FormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
    trigger,
  } = useForm<FormData>();

  const [phoneValue, setPhoneValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"success" | "error">("success");
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lecturesError, setLecturesError] = useState("");

  // Имитация отправки на сервер
  const simulateServerRequest = (): Promise<{
    success: boolean;
    message: string;
  }> => {
    return new Promise((resolve, reject) => {
      // 30% вероятности ошибки сервера
      const randomChance = Math.random();

      setTimeout(() => {
        if (randomChance < 0.3) {
          // Ошибка сервера (30%)
          reject({
            success: false,
            message:
              "Сервер временно недоступен. Пожалуйста, попробуйте позже.",
          });
        } else {
          // Успешная отправка (70%)
          resolve({
            success: true,
            message:
              "Ваша регистрация успешно отправлена! Мы свяжемся с вами в ближайшее время.",
          });
        }
      }, 1000);
    });
  };

  const onSubmit = async (data: FormData) => {
    // Проверка выбора лекций
    if (selectedCount === 0) {
      setLecturesError("Пожалуйста, выберите хотя бы одну лекцию");
      // Скролл к ошибке
      document.getElementById("lectures-error")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    setLecturesError("");

    try {
      setIsSubmitting(true);

      // Имитация запроса к серверу
      const response = await simulateServerRequest();

      if (response.success) {
        // Успешная отправка
        setModalType("success");
        setModalTitle("Успешно!");
        setModalMessage(response.message);
        setIsModalOpen(true);

        // Сбрасываем форму
        reset();
        setPhoneValue("");
        console.log("Данные формы:", { ...data, selectedCount });
      }
    } catch (error: unknown) {
      // Ошибка сервера
      const serverError = error as ServerError;
      setModalType("error");
      setModalTitle("Ошибка!");
      setModalMessage(
        serverError.message ||
          "Произошла ошибка при отправке. Пожалуйста, попробуйте снова.",
      );
      setIsModalOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Обработчик изменения телефона
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneValue(value);
    setValue("tel", value);
    trigger("tel");
  };

  return (
    <>
      <div className="form-gradient-border mt-12 ">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col justify-center gap-2"
        >
          {/* Поле ФИО */}
          <div className="flex flex-col gap-2">
            <label htmlFor="FIO">ФИО *</label>
            <input
              type="text"
              id="FIO"
              placeholder="Иванов Иван Иванович"
              className={`
                p-2 rounded-lg bg-[var(--bg-input)]
                hover:bg-[#000c1490]
                focus:outline-none focus:ring-2 focus:ring-[#75C9EA]
                transition-all duration-200
                ${errors.FIO ? "ring-1 ring-red-500" : ""}
              `}
              {...register("FIO", {
                required: "Поле ФИО обязательно для заполнения",
                minLength: {
                  value: 3,
                  message: "ФИО должно содержать минимум 3 символа",
                },
              })}
            />
            {errors.FIO && (
              <p className="text-red-400 text-sm mt-1">{errors.FIO.message}</p>
            )}
          </div>

          {/* Поле Телефон с маской */}
          <div className="flex flex-col gap-2 pt-6">
            <label htmlFor="tel">Телефон *</label>
            <InputMask
              component="input"
              mask="+7 (___) ___-__-__"
              replacement={{ _: /\d/ }}
              id="tel"
              value={phoneValue}
              onChange={handlePhoneChange}
              placeholder="+7 (987) 654-32-10"
              className={`
                p-2 rounded-lg bg-[var(--bg-input)]
                hover:bg-[#000c1490]
                focus:outline-none focus:ring-2 focus:ring-[#75C9EA]
                transition-all duration-200
                ${errors.tel ? "ring-1 ring-red-500" : ""}
              `}
            />
            <input
              type="hidden"
              {...register("tel", {
                required: "Поле Телефон обязательно для заполнения",
                pattern: {
                  value: /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/,
                  message: "Введите корректный номер телефона",
                },
              })}
            />
            {errors.tel && (
              <p className="text-red-400 text-sm mt-1">{errors.tel.message}</p>
            )}
          </div>

          {/* Поле Компания */}
          <div className="flex flex-col gap-2 pt-6">
            <label htmlFor="company">Компания *</label>
            <input
              type="text"
              id="company"
              placeholder="Название компании"
              className={`
                p-2 rounded-lg bg-[var(--bg-input)]
                hover:bg-[#000c1490]
                focus:outline-none focus:ring-2 focus:ring-[#75C9EA]
                transition-all duration-200
                ${errors.company ? "ring-1 ring-red-500" : ""}
              `}
              {...register("company", {
                required: "Поле Компания обязательно для заполнения",
                minLength: {
                  value: 2,
                  message:
                    "Название компании должно содержать минимум 2 символа",
                },
              })}
            />
            {errors.company && (
              <p className="text-red-400 text-sm mt-1">
                {errors.company.message}
              </p>
            )}
          </div>

          {/* Поле Должность */}
          <div className="flex flex-col gap-2 pt-6">
            <label htmlFor="post">Должность *</label>
            <input
              type="text"
              id="post"
              placeholder="Руководитель отдела..."
              className={`
                p-2 rounded-lg bg-[var(--bg-input)]
                hover:bg-[#000c1490]
                focus:outline-none focus:ring-2 focus:ring-[#75C9EA]
                transition-all duration-200
                ${errors.post ? "ring-1 ring-red-500" : ""}
              `}
              {...register("post", {
                required: "Поле Должность обязательно для заполнения",
                minLength: {
                  value: 2,
                  message: "Должность должна содержать минимум 2 символа",
                },
              })}
            />
            {errors.post && (
              <p className="text-red-400 text-sm mt-1">{errors.post.message}</p>
            )}
          </div>

          {/* Поле Email */}
          <div className="flex flex-col gap-2 pt-6">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              placeholder="example@company.ru"
              className={`
                p-2 rounded-lg bg-[var(--bg-input)]
                hover:bg-[#000c1490]
                focus:outline-none focus:ring-2 focus:ring-[#75C9EA]
                transition-all duration-200
                ${errors.email ? "ring-1 ring-red-500" : ""}
              `}
              {...register("email", {
                required: "Поле Email обязательно для заполнения",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Введите корректный email адрес",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Поле Вопросы (необязательное) */}
          <div className="flex flex-col gap-2 pt-6">
            <label htmlFor="questions">Ваши вопросы к обсуждению</label>
            <textarea
              id="questions"
              placeholder="Какие темы вам особенно интересны?"
              className="
                h-[159px] resize-none p-2 rounded-lg bg-[var(--bg-input)] 
                placeholder:whitespace-pre-line placeholder:align-top
                hover:bg-[#000c1490]
                focus:outline-none focus:ring-2 focus:ring-[#75C9EA]
                transition-all duration-200
              "
              {...register("questions")}
            />
          </div>

          {/* Счётчик выбранных лекций и ошибка */}
          <div className="mt-6">
            <p>
              Выбрано{" "}
              <span className="text-[#75C9EA] font-semibold">
                {selectedCount}
              </span>{" "}
              лекции
            </p>
            {lecturesError && (
              <p
                id="lectures-error"
                className="text-red-400 text-sm mt-2 animate-fadeIn"
              >
                ⚠️ {lecturesError}
              </p>
            )}
          </div>

          {/* Кнопка отправки */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`
              btn-gradient mt-12 px-6 py-3 rounded-lg 
              transition-all duration-300
              ${
                isSubmitting
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:opacity-90 hover:scale-105 active:scale-95"
              }
            `}
          >
            {isSubmitting ? "Отправка..." : "Зарегистрироваться"}
          </button>

          {/* Соглашение */}
          <p className="dop-text text-center">
            Нажимая кнопку, вы соглашаетесь с
            <a href="/" className="hover:text-white transition-colors">
              политикой обработки персональных данных.
            </a>
          </p>
        </form>
      </div>

      {/* Модальное окно */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
        message={modalMessage}
        type={modalType}
      />
    </>
  );
}
