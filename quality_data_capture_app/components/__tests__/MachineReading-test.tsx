import React from 'react';
import { render } from '@testing-library/react-native';
import MachineReading from '../MachineReading';

describe('MachineReading', () => {
  it('renders the machine name', () => {
    const { getByText } = render(
      <MachineReading
        machineName="Test Machine"
        reading="123"
        onReadingChange={() => {}}
        onImageCapture={() => {}}
        imageUri={null}
      />
    );

    expect(getByText('Test Machine')).toBeTruthy();
  });
});
