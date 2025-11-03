export function ConflictSwagger(message: string, statusCode = 409) {
  return {
    status: statusCode,
    description: message,
    example: { message, error: 'Conflict', statusCode }
  };
}
