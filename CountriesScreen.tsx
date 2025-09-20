import React, { useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

// Define TypeScript interface for Country
interface Country {
  code: string;
  name: string;
  emoji: string;
  capital?: string;
}

// GraphQL query
const GET_COUNTRIES = gql`
  query GetCountries {
    countries {
      code
      name
      emoji
      capital
    }
  }
`;

export default function CountriesScreen() {
  const [searchTerm, setSearchTerm] = useState('');
  const { loading, data, error } = useQuery<{ countries: Country[] }>(GET_COUNTRIES);

  // Filter countries based on search term
  const filteredCountries = data?.countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search country..."
        style={styles.input}
        onChangeText={setSearchTerm}
        value={searchTerm}
        accessibilityLabel="Search for a country"
        accessibilityHint="Type to filter the list of countries"
      />
      {loading && <ActivityIndicator style={styles.loader} />}
      {error && <Text style={styles.error}>Error: {error.message}</Text>}
      <FlatList
        data={filteredCountries}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <View style={styles.row} accessible>
            <Text style={styles.name}>
              {item.emoji} {item.name}
            </Text>
            {item.capital && (
              <Text style={styles.capital}>Capital: {item.capital}</Text>
            )}
          </View>
        )}
        ListEmptyComponent={() =>
          !loading && !error && (
            <Text style={styles.empty}>
              {data ? 'No results found' : 'No data available'}
            </Text>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  loader: { marginTop: 12 },
  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  name: { fontSize: 16, fontWeight: '600' },
  capital: { fontSize: 14, color: '#555' },
  error: { color: 'red', marginTop: 8 },
  empty: { textAlign: 'center', marginTop: 20, color: '#666' },
});