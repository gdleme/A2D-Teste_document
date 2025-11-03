export function SuccessfullySwagger(message: string, statusCode = 201) {
  return {
    status: statusCode,
    description: 'Successfully',
    example: { message, statusCode }
  };
}
