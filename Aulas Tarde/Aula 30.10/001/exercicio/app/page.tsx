'use client';
import { useState } from 'react';
import ParticipantForm from './components/ParticipantForm';
import ParticipantList from './components/ParticipantList';
import { Participant } from './types';
import { v4 as uuidv4 } from 'uuid';

export default function Home() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [filter, setFilter] = useState<'todas' | 'maiores' | 'menores'>('todas');

  const addParticipant = (name: string, age: number) => {
    const newParticipant: Participant = {
      id: uuidv4(),
      name,
      age,
    };
    setParticipants([...participants, newParticipant]);
  };

  const clearForm = () => {
    // handled in form component
  };

  const removeParticipant = (id: string) => {
    setParticipants(participants.filter(p => p.id !== id));
  };

  return (
    <main>
      <h1>Lista de Participantes</h1>
      <ParticipantForm onAdd={addParticipant} onClear={clearForm} />
      <div>
        <label>Filtro:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value as any)}>
          <option value="todas">Todas</option>
          <option value="maiores">Maiores</option>
          <option value="menores">Menores</option>
        </select>
      </div>
      <div className='participant-list'>
        <ParticipantList
        participants={participants}
        onRemove={removeParticipant}
        filter={filter}
      />
      </div>
      
    </main>
  );
}