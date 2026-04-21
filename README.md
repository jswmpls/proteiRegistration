# Регистрация на лекторий

## 📌 О проекте

Веб-приложение для регистрации на лекции с возможностью:
* выбора интересующих тем
* просмотра программы
* заполнения формы регистрации

---

## ⚙️ Технологии
* React 19
* TypeScript
* Tailwind CSS v4
* React Hook Form
* Vite
* @react-input/mask

---

## 📁 Структура проекта

```
public/
├── fonts/
│   ├── Montserrat-Regular.ttf
│   └── Montserrat-SemiBold.ttf
├── img/
│   ├── АлександрГригорищенко.png
│   ├── ВиталийПыхалов.png
│   ├── ИванЧеркасец.png
│   └── МаксимГалушкин.png
│   └── ПавелФилиппов.png
│   └── РоманДмитриев.png
│   └── РоманПотишний.png
│   └── none.png
└── icons/
    └── arrow.svg

src/
├── components/
│   ├── LectureProgram/
│   │   ├── CartTheme.tsx
│   │   ├── DataList.tsx
│   │   └── LectureProgram.tsx
│   └── FormRegistr/
│       ├── Form.tsx
│       ├── FormRegistration.tsx
│       └── Modal.tsx
├── data/
│   └── lectures.json
├── App.tsx
├── main.tsx
└── index.css
```

---

## 🚀 Локальный запуск

### Требования

* Node.js **18+**
* npm

---

### 1. Клонирование репозитория

```
git clone https://github.com/jswmpls/proteiRegistration
cd proteiRegistration
```

---

### 2. Установка зависимостей

```
npm install
```

---

### 3. Установка дополнительных библиотек

```
npm install react-hook-form @react-input/mask
```

---

### 4. Запуск проекта

```
npm run dev
```

Открой в браузере:

```
http://localhost:5173
```
