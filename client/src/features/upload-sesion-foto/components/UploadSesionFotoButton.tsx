import { useRef, useState } from 'react';
import { Button, Group, Select } from '@mantine/core';
import { IconPhotoPlus } from '@tabler/icons-react';
import { useUploadSesionFoto } from '../hooks/use-upload-sesion-foto';

interface UploadSesionFotoButtonProps {
  pacienteId: string;
  sesionId: string;
  fotosCount: number;
}

export function UploadSesionFotoButton({
  pacienteId,
  sesionId,
  fotosCount,
}: UploadSesionFotoButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [etiqueta, setEtiqueta] = useState<string | null>('none');
  const upload = useUploadSesionFoto();
  const hasReachedLimit = fotosCount >= 10;

  async function uploadFiles(files: File[]) {
    for (const file of files) {
      try {
        await upload.mutateAsync({
          pacienteId,
          sesionId,
          file,
          etiqueta: etiqueta === 'none' ? undefined : etiqueta ?? undefined,
        });
      } catch {
        // The mutation displays the error notification; continue with other selected files.
      }
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = '';
    if (files.length > 0) {
      void uploadFiles(files);
    }
  }

  return (
    <Group gap="xs" align="flex-end" wrap="wrap">
      <Select
        label="Etiqueta"
        size="xs"
        w={140}
        value={etiqueta}
        onChange={setEtiqueta}
        disabled={upload.isPending || hasReachedLimit}
        data={[
          { value: 'none', label: 'Sin etiqueta' },
          { value: 'Antes', label: 'Antes' },
          { value: 'Después', label: 'Después' },
        ]}
      />
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        aria-label="Seleccionar fotos de la sesión"
        hidden
        onChange={handleFileChange}
      />
      <Button
        size="xs"
        color="pink"
        leftSection={<IconPhotoPlus size={16} />}
        loading={upload.isPending}
        disabled={hasReachedLimit}
        onClick={() => inputRef.current?.click()}
      >
        {hasReachedLimit ? 'Máximo de fotos alcanzado' : 'Agregar fotos'}
      </Button>
    </Group>
  );
}
