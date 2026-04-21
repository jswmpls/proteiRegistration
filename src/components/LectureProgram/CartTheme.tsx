interface Lecture {
  id: number;
  date: number;
  photo: string;
  time: string;
  title: string;
  description: string;
  command: string;
}

interface CartThemeProps {
  lecture: Lecture;
  isSelected: boolean;
  onSelect: (id: number) => void;
}

export default function CartTheme({
  lecture,
  isSelected,
  onSelect,
}: CartThemeProps) {
  return (
    <li
      onClick={() => onSelect(lecture.id)}
      className={`
      flex 
      flex-col 
      sm:flex-row 
      gap-3 
      sm:gap-4 
      md:gap-6
      bg-gradient 
      rounded-lg 
      p-4 
      sm:p-5 
      md:p-6
      hover:opacity-95 
      transition-all 
      duration-300
      ${isSelected ? "ring-2 ring-[#75C9EA] ring-offset-2 ring-offset-[#131c2d]" : ""}`}
    >
      {/* Изображение */}
      <img
        src={lecture.photo}
        alt="Изображение выступающего"
        className="
          w-full 
          sm:w-[100px] 
          md:w-[120px] 
          lg:w-[140px]
          h-[200px] 
          sm:h-[140px] 
          md:h-[160px] 
          lg:h-[180px]
          object-cover 
          rounded-lg
        "
      />

      {/* Контент */}
      <div className="flex flex-col gap-2 flex-1">
        {/* Время */}
        <div className="card-time-box self-start">
          <p
            className="
            card-time-text 
            text-xs 
            sm:text-sm 
            md:text-base
          "
          >
            {lecture.time}
          </p>
        </div>

        {/* Заголовок */}
        <h3
          className="
          text-lg 
          sm:text-xl 
          md:text-2xl 
          lg:text-3xl
          font-semibold 
          leading-tight
        "
        >
          {lecture.title}
        </h3>

        {/* Описание */}
        <p
          className="
          card-description 
          text-sm 
          sm:text-base
          opacity-90
        "
        >
          {lecture.description}
        </p>

        {/* Команда */}
        <p
          className="
          card-description 
          text-sm 
          sm:text-base
        "
        >
          {lecture.command}
        </p>
      </div>
    </li>
  );
}
