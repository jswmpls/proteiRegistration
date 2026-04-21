import Form from "./Form";

interface FormRegistrationProps {
  selectedCount: number;
}

export default function FormRegistration({
  selectedCount,
}: FormRegistrationProps) {
  return (
    <div className="w-[360px]">
      <h1 className="text-center">Регистрация на лекторий</h1>
      <Form selectedCount={selectedCount} />
    </div>
  );
}
