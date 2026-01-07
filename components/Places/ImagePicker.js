import React, { useState } from 'react';
import { Button, View, Alert } from 'react-native';
import { launchCameraAsync } from 'react-native-image-picker';

function ImagePicker() {
  const [hasPermission, setHasPermission] = useState(false);

  // Function to handle image capture
  async function takeImageHandler() {
    // Launch the camera and capture the image
    const image = await launchCameraAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.5, // Adjust image quality (0.0 to 1.0)
    });

    if (!image.didCancel) {
      console.log(image);
      // You can process the captured image here, like storing it or displaying it
    } else {
      console.log('Image capture was canceled');
    }
  }

  return (
    <View>
      <Button title="Take Image" onPress={takeImageHandler} />
    </View>
  );
}

export default ImagePicker;

