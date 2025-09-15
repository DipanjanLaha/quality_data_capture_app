import { useState, useEffect } from 'react';
import { StyleSheet, TextInput, Button, ScrollView, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { Text, View } from '@/components/Themed';
import MachineReading from '@/components/MachineReading';


export default function DataEntryScreen() {
  const [date, setDate] = useState('');
  const [batchNumber, setBatchNumber] = useState('');
  const [readings, setReadings] = useState(Array(10).fill({ reading: '', imageUri: null }));

  useEffect(() => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString();
    setDate(formattedDate);
  }, []);

  const handleReadingChange = (text, index) => {
    const newReadings = [...readings];
    newReadings[index] = { ...newReadings[index], reading: text };
    setReadings(newReadings);
  };

  const handleImageCapture = async (index) => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Sorry, we need camera permissions to make this work!');
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const newReadings = [...readings];
      newReadings[index] = { ...newReadings[index], imageUri: result.assets[0].uri };
      setReadings(newReadings);
    }
  };

  const handleSave = () => {
    // NOTE: Local storage implementation is blocked by a persistent environment
    // issue that prevents the installation of new packages.
    // For now, we will just log the data to the console and show an alert.
    console.log("Data to be saved:", {
      date,
      batchNumber,
      readings,
    });

    Alert.alert(
      "Data Saved (Simulated)",
      "The data has been logged to the console. Local storage is currently unavailable due to an environment issue."
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Data Entry</Text>

      <View style={styles.fieldContainer}>
        <Text>Date: {date}</Text>
      </View>

      <View style={styles.fieldContainer}>
        <Text>Batch Number:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter batch number"
          value={batchNumber}
          onChangeText={setBatchNumber}
        />
      </View>

      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

      {readings.map((reading, index) => (
        <MachineReading
          key={index}
          machineName={`Machine ${index + 1}`}
          reading={reading.reading}
          onReadingChange={(text) => handleReadingChange(text, index)}
          onImageCapture={() => handleImageCapture(index)}
          imageUri={reading.imageUri}
        />
      ))}

      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

      <Button title="Save" onPress={handleSave} />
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
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginTop: 5,
    color: 'white',
  },
  separator: {
    marginVertical: 20,
    height: 1,
    width: '100%',
  },
});
