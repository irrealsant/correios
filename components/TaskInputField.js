import React, { useState } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';
import {
  Platform,
  KeyboardAvoidingView,
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function TaskInputField(props) {
  const [task, setTask] = useState();
  const [photo, setPhoto] = useState(null);
  const [permissao, requestPermission] = useCameraPermissions();
  const [cameraRef, setCameraRef] = useState(null);
  const [cameraType, setCameraType] = useState('back');
  const [showCamera, setShowCamera] = useState(false);

  const handleAddTask = (value) => {
    props.addTask(value, photo);
    setTask('');
    setPhoto(null);
  };

  const abrirCamera = async () => {
    if (!permissao?.granted) {
      const resultado = await requestPermission();
      if (!resultado.granted) {
        Alert.alert(
          'Permissão negada',
          'É necessário permitir o acesso à câmera.'
        );
        return;
      }
    }
    setShowCamera(true);
  };

  const tirarFoto = async () => {
    if (cameraRef) {
      // pega a referência de CameraView e captura a imagem
      const foto = await cameraRef.takePictureAsync();
      setPhoto(foto.uri);
      setShowCamera(false);
    }
  };

  const trocarCamera = () => {
    setCameraType((current) => (current === 'back' ? 'front' : 'back'));
  };

  
  if (showCamera) {
    return (
      <View style={styles.cameraFullscreen}>
        <CameraView
          style={styles.camera}
          ref={(ref) => setCameraRef(ref)}
          facing={cameraType}>
          <View style={styles.cameraButtonContainer}>
            <TouchableOpacity
              style={styles.cameraButton}
              onPress={() => setShowCamera(false)}>
              <MaterialIcons name="close" size={26} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.cameraButton} onPress={tirarFoto}>
              <MaterialIcons name="camera" size={26} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cameraButton}
              onPress={trocarCamera}>
              <MaterialIcons
                name="flip-camera-android"
                size={26}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <TouchableOpacity onPress={abrirCamera}>
        <AntDesign name="camera" size={24} color="black" />
      </TouchableOpacity>
      <TextInput
        style={styles.inputField}
        value={task}
        onChangeText={(text) => setTask(text)}
        placeholder={'Informe o local de entrega'}
        placeholderTextColor={'#fff'}
        clearButtonMode="always"
      />
      <TouchableOpacity onPress={() => handleAddTask(task)}>
        <View style={styles.button}>
          <MaterialIcons name="keyboard-arrow-up" size={24} color="black" />
        </View>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderColor: '#fff',
    backgroundColor: '#2B489A',
    borderWidth: 1,
    marginHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    position: 'absolute',
    bottom: 20,
  },
  inputField: {
    color: '#fff',
    height: 50,
    flex: 1,
  },
  button: {
    height: 30,
    width: 30,
    borderRadius: 5,
    backgroundColor: '#F7CE1C',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  cameraFullscreen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
  },
  camera: {
    flex: 1,
  },
  cameraButtonContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingBottom: 40,
  },
  cameraButton: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 15,
    borderRadius: 50,
  },
});