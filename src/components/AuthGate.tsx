import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { unlockApp } from '../store/authSlice';
import { RootState } from '../store/store';

export function AuthGate({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const { loading } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    dispatch(unlockApp() as any);
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

 

  return <>{children}</>;
}
