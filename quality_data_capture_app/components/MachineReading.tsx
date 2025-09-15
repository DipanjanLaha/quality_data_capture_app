import React from 'react';
import { StyleSheet, TextInput, Button, Image } from 'react-native';
import { Text, View } from './Themed';

type MachineReadingProps = {
  machineName: string;
  reading: string;
  onReadingChange: (text: string) => void;
  onImageCapture: () => void;
  imageUri: string | null;
};

export default function MachineReading({
  machineName,
  reading,
  onReadingChange,
  onImageCapture,
  imageUri,
}: MachineReadingProps) {
  return (
    <View style={styles.machineReadingContainer}>
      <Text>{machineName}</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter reading"
        keyboardType="numeric"
        value={reading}
        onChangeText={onReadingChange}
      />
      <Button title="Capture Image" onPress={onImageCapture} />
      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
    </View>
  );
}

const styles = StyleSheet.create({
  machineReadingContainer: {
    marginBottom: 15,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginTop: 5,
    color: 'white',
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 10,
    alignSelf: 'center',
  },
});
