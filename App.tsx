import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
} from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import CountriesScreen from './CountriesScreen'; // ✅ Correct filename

const client = new ApolloClient({
  link: new HttpLink({
    uri: 'https://countries.trevorblades.com/', // Public GraphQL API
  }),
  cache: new InMemoryCache(),
});

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent />
      </SafeAreaProvider>
    </ApolloProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <CountriesScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
