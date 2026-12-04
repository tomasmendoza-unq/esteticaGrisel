import { TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';

interface SearchPacienteProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchPaciente({ value, onChange }: SearchPacienteProps) {
  return (
    <TextInput
      placeholder="Buscar por nombre, apellido o teléfono..."
      leftSection={<IconSearch size={16} />}
      value={value}
      onChange={(e) => onChange(e.currentTarget.value)}
      style={{ flex: 1, minWidth: 260 }}
    />
  );
}
