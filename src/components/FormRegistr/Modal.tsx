import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type: "success" | "error";
}

export default function Modal({
  isOpen,
  onClose,
  title,
  message,
  type,
}: ModalProps) {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Затемнение фона */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fadeIn"
        onClick={onClose}
      />

      {/* Модальное окно */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 animate-slideIn">
        <div className="form-gradient-border p-0">
          <div className="bg-gradient rounded-2xl p-8 max-w-md w-[90vw] sm:w-full">
            {/* Иконка */}
            <div className="flex justify-center mb-4">
              {type === "success" ? (
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center animate-bounce">
                  <svg
                    className="w-8 h-8 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center animate-shake">
                  <svg
                    className="w-8 h-8 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              )}
            </div>

            {/* Заголовок */}
            <h3 className="text-2xl font-semibold text-center mb-2">{title}</h3>

            {/* Сообщение */}
            <p className="text-center text-gray-300 mb-6">{message}</p>

            {/* Кнопка */}
            <button
              onClick={onClose}
              className={`
                w-full px-6 py-3 rounded-lg font-semibold transition-all
                ${
                  type === "success"
                    ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                    : "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                }
                text-white
              `}
            >
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
