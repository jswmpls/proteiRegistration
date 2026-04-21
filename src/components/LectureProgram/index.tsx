import DataList from "./DataList";

interface LectureProgramProps {
  selectedLectures: number[];
  onToggleLecture: (id: number) => void;
}

export default function LectureProgram({
  selectedLectures,
  onToggleLecture,
}: LectureProgramProps) {
  return (
    <div className="lg:w-[743px]">
      <h1>Программа лектория</h1>
      <p className="pt-6 max-w-[576px]">
        Выберите интересующие вас темы и составьте индивидуальное расписание.
        Регистрация доступна на каждое событие отдельно.
      </p>
      <DataList
        selectedLectures={selectedLectures}
        onToggleLecture={onToggleLecture}
      />
    </div>
  );
}
