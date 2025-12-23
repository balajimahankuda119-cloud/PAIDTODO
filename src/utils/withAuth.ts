import { Alert } from 'react-native';
import { requireLocalAuth } from '../services/localAuth';

export async function withAuth(
  action: () => void | Promise<void>,
  message?: string
) {
  const ok = await requireLocalAuth(message);

  if (!ok) {
    Alert.alert('Authentication failed', 'Action cancelled');
    return;
  }

  await action();
}
