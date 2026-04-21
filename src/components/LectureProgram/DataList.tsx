import React from "react";
import CartTheme from "../LectureProgram/CartTheme";
import lectures from "../../data/lectures.json";

interface DataListProps {
  selectedLectures: number[];
  onToggleLecture: (id: number) => void;
}

export default function DataList({
  selectedLectures,
  onToggleLecture,
}: DataListProps) {
  const [openDates, setOpenDates] = React.useState<Record<number, boolean>>({
    7: true,
    8: true,
    9: true,
  });

  // Группируем лекции по датам
  const groupedLectures = lectures.reduce(
    (acc: Record<number, typeof lectures>, lecture) => {
      if (!acc[lecture.date]) {
        acc[lecture.date] = [];
      }
      acc[lecture.date].push(lecture);
      return acc;
    },
    {},
  );

  const sortedDates = Object.keys(groupedLectures)
    .map(Number)
    .sort((a, b) => a - b);

  const toggleDate = (date: number) => {
    setOpenDates((prev) => ({ ...prev, [date]: !prev[date] }));
  };

  return (
    <div
      className="
      w-full 
      max-w-7xl 
      mx-auto
      pt-6 
      sm:pt-8 
      md:pt-10 
      lg:pt-12
    "
    >
      {sortedDates.map((date) => (
        <div
          key={date}
          className="
          mb-6 
          sm:mb-8 
          md:mb-10 
          lg:mb-12
        "
        >
          {/* Заголовок с датой */}
          <button
            onClick={() => toggleDate(date)}
            className="
              flex 
              gap-2 
              sm:gap-2.5 
              items-center 
              mb-3 
              sm:mb-4 
              md:mb-5 
              lg:mb-6
              hover:opacity-80 
              transition-opacity
              w-full
              sm:w-auto
              text-left
            "
          >
            <h1
              className="
              text-2xl 
              sm:text-3xl 
              md:text-4xl 
              lg:text-5xl
              font-semibold
            "
            >
              {date} апреля
            </h1>
            <img
              src="/icons/arrow.svg"
              alt="Стрелка вниз / вверх"
              className={`w-5 
                h-5 
                sm:w-6 
                sm:h-6 
                md:w-7 
                md:h-7
                transition-transform 
                duration-300
                ${openDates[date] ? "rotate-180" : ""}`}
            />
          </button>

          {/* Линия - показываем сразу если список закрыт */}
          {!openDates[date] && (
            <div className="line-gradient w-full h-[1px] mt-4 mb-4" />
          )}

          {/* Список лекций */}
          {openDates[date] && (
            <>
              <ul
                className="
                flex 
                flex-col 
                gap-3 
                sm:gap-4 
                md:gap-5 
                lg:gap-6
              "
              >
                {groupedLectures[date].map((lecture) => (
                  <CartTheme
                    key={lecture.id}
                    lecture={lecture}
                    isSelected={selectedLectures.includes(lecture.id)}
                    onSelect={onToggleLecture}
                  />
                ))}
              </ul>
              {/* Линия - показываем после списка если он открыт */}
              <div className="line-gradient w-full h-[1px] mt-6 sm:mt-8 md:mt-10 lg:mt-12" />
            </>
          )}
        </div>
      ))}
    </div>
  );
}
