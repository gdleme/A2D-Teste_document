export function UnauthorizedSwagger() {
  return {
    status: 401,
    description: 'Unauthorized',
    example: { message: 'Unauthorized', statusCode: 401 }
  };
}
