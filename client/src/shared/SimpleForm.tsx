import { Fragment, useState } from 'react';
import {
  Button,
  Chip,
  Divider,
  Grid,
  Group,
  Input,
  Select,
  SegmentedControl,
  Stack,
  Switch,
  TagsInput,
  Textarea,
  Text,
  TextInput,
} from '@mantine/core';
import {
  useForm,
  type FormErrors,
  type FormValidateInput,
  type LooseKeys,
  type UseFormReturnType,
} from '@mantine/form';
import { DateInput as MantineDateInput } from '@mantine/dates';
import { notifications } from '@mantine/notifications';
import { notifyHandler } from './notifyHandler';

export type SimpleFormFieldType =
  | 'text'
  | 'email'
  | 'date'
  | 'textarea'
  | 'tags'
  | 'switch'
  | 'select'
  | 'segmented'
  | 'chips';

export interface SimpleFormOption {
  value: string;
  label: string;
}

export interface SimpleFormOptionGroup {
  label: string;
  options: readonly SimpleFormOption[];
}

export interface SimpleFormField<TValues extends Record<string, any>> {
  name: LooseKeys<TValues>;
  type: SimpleFormFieldType;
  label: string;
  section?: string;
  placeholder?: string;
  required?: boolean;
  clearable?: boolean;
  data?: readonly SimpleFormOption[];
  groups?: readonly SimpleFormOptionGroup[];
  onFalse?: (
    form: Pick<UseFormReturnType<TValues>, 'setFieldValue' | 'clearFieldError'>,
  ) => void;
  descriptionByValue?: Record<string, string>;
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

function getFieldLabel<TValues extends Record<string, any>>(
  fieldName: string,
  fields: SimpleFormField<TValues>[],
): string {
  const field = fields.find((candidate) => String(candidate.name) === fieldName);
  if (field) {
    return field.label;
  }

  const readableName = fieldName.split('.').at(-1) ?? fieldName;
  return readableName
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/^./, (character) => character.toUpperCase());
}

function showValidationErrors<TValues extends Record<string, any>>(
  errors: FormErrors,
  fields: SimpleFormField<TValues>[],
) {
  const errorNames = Object.keys(errors);
  const labels = errorNames.map((name) => getFieldLabel(name, fields));
  const message =
    labels.length === 1
      ? `Falta completar el campo obligatorio: ${labels[0]}`
      : `Faltan completar ${labels.length} campos obligatorios: ${labels.join(', ')}`;

  notifications.show({
    title: 'Revisá los campos del formulario',
    message,
    color: 'red',
  });
}

function focusFirstInvalidField() {
  requestAnimationFrame(() => {
    const invalidField =
      document.querySelector<HTMLElement>('[data-field-error="true"]');
    if (!invalidField) {
      return;
    }

    invalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const focusTarget =
      invalidField.querySelector<HTMLElement>(
        'input:not([type="hidden"]), textarea, button, [role="combobox"], [role="radio"], [role="checkbox"], [tabindex]:not([tabindex="-1"])',
      ) ?? invalidField;
    focusTarget.focus({ preventScroll: true });
  });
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

  const handleSubmit = form.onSubmit(
    async (values) => {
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
    },
    (errors) => {
      showValidationErrors(errors, definition.fields);
      focusFirstInvalidField();
    },
  );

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
            const selectedDescription =
              field.descriptionByValue?.[String(inputProps.value ?? '')];
            const previousSection = visibleFields[index - 1]?.section;
            const hasFieldError =
              form.errors[String(field.name)] !== undefined;

            return (
              <Fragment key={String(field.name)}>
                {field.section && field.section !== previousSection && (
                  <Grid.Col span={12}>
                    <Divider
                      label={
                        <Text
                          size="sm"
                          fw={700}
                          c="pink.8"
                          tt="uppercase"
                        >
                          {field.section}
                        </Text>
                      }
                      labelPosition="left"
                      color="pink.2"
                      size="sm"
                    />
                  </Grid.Col>
                )}
                <Grid.Col
                  span={{ base: 12, sm: field.span ?? 6 }}
                  data-field-error={hasFieldError ? 'true' : undefined}
                  aria-invalid={hasFieldError || undefined}
                  tabIndex={hasFieldError ? -1 : undefined}
                >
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
                  {field.type === 'select' && (
                    <Select
                      label={field.label}
                      placeholder={field.placeholder}
                      data={[...(field.data ?? [])]}
                      description={selectedDescription}
                      clearable={field.clearable}
                      withAsterisk={field.required}
                      comboboxProps={{ withinPortal: false }}
                      {...inputProps}
                    />
                  )}
                  {field.type === 'segmented' && (
                    <Input.Wrapper
                      label={field.label}
                      error={form.errors[field.name]}
                      withAsterisk={field.required}
                    >
                      <Stack gap="xs">
                        <SegmentedControl
                          data={[...(field.data ?? [])]}
                          color="pink"
                          fullWidth
                          value={inputProps.value ?? ''}
                          onChange={inputProps.onChange}
                        />
                        {selectedDescription && (
                          <Text size="xs" c="dimmed">
                            {selectedDescription}
                          </Text>
                        )}
                      </Stack>
                    </Input.Wrapper>
                  )}
                  {field.type === 'chips' && (
                    <Input.Wrapper
                      label={field.label}
                      error={form.errors[field.name]}
                      withAsterisk={field.required}
                    >
                      <Chip.Group
                        multiple
                        value={inputProps.value ?? []}
                        onChange={inputProps.onChange}
                      >
                        <Stack gap="md">
                          {(field.groups ?? [
                            { label: '', options: field.data ?? [] },
                          ]).map((group) => (
                            <Stack key={group.label || 'options'} gap="xs">
                              {group.label && (
                                <Divider
                                  label={
                                    <Text
                                      size="sm"
                                      fw={700}
                                      c="pink.8"
                                      tt="uppercase"
                                    >
                                      {group.label}
                                    </Text>
                                  }
                                  labelPosition="left"
                                  color="pink.2"
                                  size="sm"
                                />
                              )}
                              <Group gap="xs">
                                {group.options.map((option) => (
                                  <Chip
                                    key={option.value}
                                    value={option.value}
                                    color="pink"
                                    size="md"
                                  >
                                    {option.label}
                                  </Chip>
                                ))}
                              </Group>
                            </Stack>
                          ))}
                        </Stack>
                      </Chip.Group>
                    </Input.Wrapper>
                  )}
                  {field.type === 'switch' && (
                    <Switch
                      label={field.label}
                      color="pink"
                      {...inputProps}
                      onChange={(event) => {
                        const checked = event.currentTarget.checked;
                        inputProps.onChange(event);
                        if (!checked) {
                          field.onFalse?.(form);
                        }
                      }}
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
