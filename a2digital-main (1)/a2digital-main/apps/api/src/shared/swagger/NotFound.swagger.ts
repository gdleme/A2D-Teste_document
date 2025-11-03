export function NotFoundSwagger(message: string, statusCode = 404) {
  return {
    status: statusCode,
    description: 'Not Found',
    example: { message, error: 'Not Found', statusCode }
  };
}
