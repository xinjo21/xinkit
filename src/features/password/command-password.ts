let pendingPassword: string | null = null;

export function handoffCommandPassword(password: string) {
  pendingPassword = password;
}

export function consumeCommandPassword() {
  const password = pendingPassword;
  pendingPassword = null;
  return password;
}
