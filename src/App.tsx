import {AppNavigation} from '@/navigation/app';
import React from 'react';
import {
  NavigationContainer,
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
} from '@react-navigation/native';
import {StoreProvider} from '@/context/StoreContext';
import {setDefaultOptions} from 'date-fns';
import {ru} from 'date-fns/locale';
import {useColorScheme} from 'react-native';

setDefaultOptions({
  locale: ru,
});

const App = () => {
  const scheme = useColorScheme();

  return (
    <StoreProvider>
      <NavigationContainer theme={scheme !== 'dark' ? NavigationDarkTheme : NavigationDefaultTheme}>
        <AppNavigation />
      </NavigationContainer>
    </StoreProvider>
  );
};

export default App;
