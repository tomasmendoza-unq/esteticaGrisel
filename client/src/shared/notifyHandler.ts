import { HttpError } from '@tomasmendoza-unq/http-client';
import { notifications } from '@mantine/notifications';

type NotifyHandlerEvent =
  | {
      status: 'success';
      response: unknown;
      title: string;
      message: string;
    }
  | {
      status: 'error';
      error: unknown;
      title: string;
      fallbackMessage: string;
    };

function getErrorMessage(error: unknown, fallbackMessage: string): string {
  if (error instanceof HttpError) {
    const data = error.getData;
    const validationErrors = Object.values(data.errors ?? {});
    const detail =
      'detail' in data && typeof data.detail === 'string'
        ? data.detail
        : undefined;

    return (
      validationErrors.join(' ') ||
      detail ||
      error.getMessage ||
      fallbackMessage
    );
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallbackMessage;
}

export function notifyHandler(event: NotifyHandlerEvent): void {
  if (event.status === 'success') {
    const responseMessage =
      typeof event.response === 'object' &&
      event.response !== null &&
      'message' in event.response &&
      typeof event.response.message === 'string'
        ? event.response.message
        : event.message;

    notifications.show({
      title: event.title,
      message: responseMessage,
      color: 'teal',
    });
    return;
  }

  notifications.show({
    title: event.title,
    message: getErrorMessage(event.error, event.fallbackMessage),
    color: 'red',
  });
}
