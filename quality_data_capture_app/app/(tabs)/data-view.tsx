// NOTE: This screen uses mock data because the implementation of local storage
// is blocked by a persistent environment issue that prevents package installation.
import { useState } from 'react';
import { StyleSheet, ScrollView, Image } from 'react-native';

import { Text, View } from '@/components/Themed';

const MOCK_DATA = {
  date: new Date().toLocaleDateString(),
  batchNumber: 'MOCK-12345',
  readings: Array(10).fill(null).map((_, index) => ({
    reading: (Math.random() * 100).toFixed(2),
    imageUri: `https://picsum.photos/seed/${index}/200/200`, // Placeholder image
  })),
};

export default function DataViewScreen() {
  const [selectedDate, setSelectedDate] = useState(MOCK_DATA.date);
  const [data, setData] = useState(MOCK_DATA);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Data View</Text>

      <View style={styles.fieldContainer}>
        <Text>Date: {selectedDate}</Text>
        {/* A date picker would go here in a real implementation */}
      </View>

      {data ? (
        <>
          <View style={styles.fieldContainer}>
            <Text>Batch Number: {data.batchNumber}</Text>
          </View>

          <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

          {data.readings.map((reading, index) => (
            <View key={index} style={styles.machineReadingContainer}>
              <Text style={styles.machineName}>Machine {index + 1}</Text>
              <Text>Reading: {reading.reading}</Text>
              {reading.imageUri && (
                <Image source={{ uri: reading.imageUri }} style={styles.image} />
              )}
            </View>
          ))}
        </>
      ) : (
        <Text>No data found for this date.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 15,
  },
  separator: {
    marginVertical: 20,
    height: 1,
    width: '100%',
  },
  machineReadingContainer: {
    marginBottom: 15,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
  machineName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 10,
    alignSelf: 'center',
  },
});
