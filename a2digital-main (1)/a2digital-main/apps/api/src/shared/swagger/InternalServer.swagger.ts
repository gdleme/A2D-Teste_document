export function InternalServerSwagger() {
  return {
    status: 500,
    description: 'Internal Server Error',
    example: { message: 'Internal Server Error', error: 'InternalServerError', statusCode: 500 }
  };
}
