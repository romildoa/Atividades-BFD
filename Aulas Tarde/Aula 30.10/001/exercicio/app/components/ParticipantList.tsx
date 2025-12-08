import { Participant } from '../types';

interface Props {
  participants: Participant[];
  onRemove: (id: string) => void;
  filter: 'todas' | 'maiores' | 'menores';
}

export default function ParticipantList({ participants, onRemove, filter }: Props) {
  const filtered = participants.filter(p => {
    if (filter === 'maiores') return p.age >= 18;
    if (filter === 'menores') return p.age < 18;
    return true;
  });

  const total = filtered.length;
  const maiores = filtered.filter(p => p.age >= 18).length;

  return (
    <div>
      <div>
        <strong>Total:</strong> {total} | <strong>Maiores:</strong> {maiores}
      </div>
      <ul>
        {filtered.map(p => (
          <li key={p.id}>
            {p.name} ({p.age}){' '}
            {p.age >= 18 && <span style={{ color: 'green' }}>🟢 Maior</span>}
            <button onClick={() => onRemove(p.id)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  );
}