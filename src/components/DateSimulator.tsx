import { useState } from 'react';

interface DateSimulatorProps {
  onDateChange: (date: Date | null) => void;
}

export default function DateSimulator({ onDateChange }: DateSimulatorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [simulatedDate, setSimulatedDate] = useState<string>('');

  // Datas pré-definidas para testar cada fase
  const presetDates = [
    { label: 'Antes da Copa (Hoje)', date: null },
    { label: 'Início - Fase de Grupos', date: '2026-06-11T12:00:00' },
    { label: 'Meio - Fase de Grupos', date: '2026-06-18T15:00:00' },
    { label: 'Oitavas de Final', date: '2026-06-30T18:00:00' },
    { label: 'Quartas de Final', date: '2026-07-04T20:00:00' },
    { label: 'Semifinais', date: '2026-07-08T16:00:00' },
    { label: 'Disputa de 3º Lugar', date: '2026-07-12T14:00:00' },
    { label: 'Final', date: '2026-07-13T15:00:00' },
    { label: 'Após a Copa', date: '2026-07-20T10:00:00' },
  ];

  const handlePresetClick = (dateString: string | null) => {
    if (dateString === null) {
      setSimulatedDate('');
      onDateChange(null);
    } else {
      setSimulatedDate(dateString);
      onDateChange(new Date(dateString));
    }
  };

  const handleCustomDateChange = (value: string) => {
    setSimulatedDate(value);
    if (value) {
      onDateChange(new Date(value));
    } else {
      onDateChange(null);
    }
  };

  const handleReset = () => {
    setSimulatedDate('');
    onDateChange(null);
  };

  return (
    <div className="date-simulator">
      <button
        className="simulator-toggle"
        onClick={() => setIsOpen(!isOpen)}
        title="Abrir simulador de datas (DEV)"
      >
        🕐 Debug
      </button>

      {isOpen && (
        <div className="simulator-panel">
          <div className="simulator-header">
            <h3>Simulador de Datas (DEV)</h3>
            <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className="simulator-content">
            <div className="preset-dates">
              <p className="section-label">Datas Pré-definidas:</p>
              {presetDates.map((preset, index) => (
                <button
                  key={index}
                  className={`preset-btn ${simulatedDate === preset.date ? 'active' : ''}`}
                  onClick={() => handlePresetClick(preset.date)}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="custom-date">
              <p className="section-label">Data Customizada:</p>
              <input
                type="datetime-local"
                value={simulatedDate}
                onChange={(e) => handleCustomDateChange(e.target.value)}
                className="date-input"
              />
            </div>

            <div className="simulator-actions">
              <button className="reset-btn" onClick={handleReset}>
                Resetar para Hoje
              </button>
            </div>

            {simulatedDate && (
              <div className="current-simulation">
                <p className="info-text">
                  📅 Simulando: {new Date(simulatedDate).toLocaleString('pt-BR')}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
