import ReactNativeBiometrics from 'react-native-biometrics';

const biometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: true, // PIN / Pattern fallback
});

export async function requireLocalAuth(
  message = 'Authenticate to continue'
): Promise<boolean> {
  try {
    const { available } = await biometrics.isSensorAvailable();
    if (!available) return false;

    const { success } = await biometrics.simplePrompt({
      promptMessage: message,
      cancelButtonText: 'Cancel',
    });

    return success;
  } catch {
    return false;
  }
}
