import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TaskSheetScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task Sheet Screen</Text>
      {/* Tasks for the selected sheet will go here */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
});
