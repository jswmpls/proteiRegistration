import React from "react";
import LectureProgram from "./components/LectureProgram";
import FormRegistration from "./components/FormRegistr";

export default function App() {
  const [selectedLectures, setSelectedLectures] = React.useState<number[]>([]);

  const handleToggleLecture = (id: number) => {
    setSelectedLectures((prev) => {
      if (prev.includes(id)) {
        return prev.filter((lectureId) => lectureId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 ">
      <LectureProgram
        selectedLectures={selectedLectures}
        onToggleLecture={handleToggleLecture}
      />
      <FormRegistration selectedCount={selectedLectures.length} />
    </div>
  );
}
