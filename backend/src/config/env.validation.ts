export function validateEnv(env: Record<string, unknown>) {
  const required = [
    'DATABASE_HOST',
    'DATABASE_PORT',
    'DATABASE_USERNAME',
    'DATABASE_PASSWORD',
    'DATABASE_NAME',
    'JWT_SECRET',
    'FRONTEND_URL',
  ];

  const missing = required.filter((key) => !env[key]);
  if (missing.length > 0) {
    throw new Error(`Env belum diisi: ${missing.join(', ')}`);
  }

  if (String(env.JWT_SECRET).length < 32) {
    throw new Error('JWT_SECRET minimal 32 karakter');
  }

  return env;
}