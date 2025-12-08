import { useState } from 'react';

interface Props {
  onAdd: (name: string, age: number) => void;
  onClear: () => void;
}

export default function ParticipantForm({ onAdd, onClear }: Props) {
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || age === '') return;
    onAdd(name, Number(age));
    setName('');
    setAge('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Idade"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
      />
      <button type="submit">Adicionar</button>
      <button type="button" onClick={onClear}>Limpar</button>
    </form>
  );
}