import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';
import AdminNavigator from './AdminNavigator';
import { useAuth } from '../hooks/useAuth';
import { theme } from '../constants/theme';

export default function AppNavigator() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  function renderAuthenticated() {
    return user?.role === 'super_admin' ? <AdminNavigator /> : <TabNavigator />;
  }

  return (
    <NavigationContainer
      documentTitle={{
        formatter: (options, route) => options?.title ?? route?.name ?? 'Endurance',
      }}
    >
      {isAuthenticated ? renderAuthenticated() : <AuthNavigator />}
    </NavigationContainer>
  );
}
