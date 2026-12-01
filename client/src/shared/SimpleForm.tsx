import { Fragment, useState } from 'react';
import {
  Button,
  Divider,
  Grid,
  Group,
  Stack,
  Switch,
  TagsInput,
  Textarea,
  TextInput,
} from '@mantine/core';
import { useForm, type FormValidateInput, type LooseKeys } from '@mantine/form';
import { DateInput as MantineDateInput } from '@mantine/dates';
import { notifyHandler } from './notifyHandler';

export type SimpleFormFieldType =
  | 'text'
  | 'email'
  | 'date'
  | 'textarea'
  | 'tags'
  | 'switch';

export interface SimpleFormField<TValues extends Record<string, any>> {
  name: LooseKeys<TValues>;
  type: SimpleFormFieldType;
  label: string;
  section?: string;
  placeholder?: string;
  required?: boolean;
  clearable?: boolean;
  valueFormat?: string;
  maxDate?: Date | string;
  minRows?: number;
  span?: 4 | 6 | 12;
  visibleWhen?: (values: TValues) => boolean;
}

export interface SimpleFormDefinition<TValues extends Record<string, any>> {
  initialValues: TValues;
  fields: SimpleFormField<TValues>[];
  validate?: FormValidateInput<TValues>;
  submitLabel?: string;
  cancelLabel?: string;
}

interface SimpleFormNotifications {
  successTitle: string;
  successMessage: string;
  errorTitle: string;
  errorFallbackMessage: string;
}

interface SimpleFormProps<
  TValues extends Record<string, any>,
  TRequest,
  TResponse,
> {
  form: SimpleFormDefinition<TValues>;
  adapter: (values: TValues) => TRequest;
  onSubmit: (request: TRequest) => Promise<TResponse>;
  notifications: SimpleFormNotifications;
  onSuccess?: (response: TResponse) => void;
  onCancel?: () => void;
}

export function SimpleForm<
  TValues extends Record<string, any>,
  TRequest,
  TResponse,
>({
  form: definition,
  adapter,
  onSubmit,
  notifications: notificationMessages,
  onSuccess,
  onCancel,
}: SimpleFormProps<TValues, TRequest, TResponse>) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<TValues>({
    initialValues: definition.initialValues,
    validate: definition.validate,
  });

  const handleSubmit = form.onSubmit(async (values) => {
    setIsSubmitting(true);

    let response: TResponse;
    try {
      response = await onSubmit(adapter(values));
    } catch (error: unknown) {
      setIsSubmitting(false);
      notifyHandler({
        status: 'error',
        error,
        title: notificationMessages.errorTitle,
        fallbackMessage: notificationMessages.errorFallbackMessage,
      });
      return;
    }

    setIsSubmitting(false);
    notifyHandler({
      status: 'success',
      response,
      title: notificationMessages.successTitle,
      message: notificationMessages.successMessage,
    });
    form.reset();
    onSuccess?.(response);
  });

  const visibleFields = definition.fields.filter(
    (field) => !field.visibleWhen || field.visibleWhen(form.values),
  );

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="md">
        <Grid>
          {visibleFields.map((field, index) => {
            const inputProps =
              field.type === 'switch'
                ? form.getInputProps(field.name, { type: 'checkbox' })
                : form.getInputProps(field.name);
            const previousSection = visibleFields[index - 1]?.section;

            return (
              <Fragment key={String(field.name)}>
                {field.section && field.section !== previousSection && (
                  <Grid.Col span={12}>
                    <Divider label={field.section} labelPosition="left" />
                  </Grid.Col>
                )}
                <Grid.Col span={{ base: 12, sm: field.span ?? 6 }}>
                  {field.type === 'text' && (
                    <TextInput
                      label={field.label}
                      placeholder={field.placeholder}
                      withAsterisk={field.required}
                      {...inputProps}
                    />
                  )}
                  {field.type === 'email' && (
                    <TextInput
                      type="email"
                      label={field.label}
                      placeholder={field.placeholder}
                      withAsterisk={field.required}
                      {...inputProps}
                    />
                  )}
                  {field.type === 'date' && (
                    <MantineDateInput
                      label={field.label}
                      placeholder={field.placeholder}
                      valueFormat={field.valueFormat ?? 'DD/MM/YYYY'}
                      maxDate={field.maxDate}
                      withAsterisk={field.required}
                      {...inputProps}
                    />
                  )}
                  {field.type === 'textarea' && (
                    <Textarea
                      label={field.label}
                      placeholder={field.placeholder}
                      minRows={field.minRows ?? 2}
                      withAsterisk={field.required}
                      {...inputProps}
                    />
                  )}
                  {field.type === 'tags' && (
                    <TagsInput
                      label={field.label}
                      placeholder={field.placeholder}
                      clearable={field.clearable}
                      withAsterisk={field.required}
                      {...inputProps}
                    />
                  )}
                  {field.type === 'switch' && (
                    <Switch
                      label={field.label}
                      color="pink"
                      {...inputProps}
                    />
                  )}
                </Grid.Col>
              </Fragment>
            );
          })}
        </Grid>
        <Group justify="flex-end" mt="sm">
          {onCancel && (
            <Button
              variant="default"
              type="button"
              onClick={() => {
                form.reset();
                onCancel();
              }}
              disabled={isSubmitting}
            >
              {definition.cancelLabel ?? 'Cancelar'}
            </Button>
          )}
          <Button type="submit" color="pink" loading={isSubmitting}>
            {definition.submitLabel ?? 'Guardar'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
