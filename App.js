import {
  Keyboard,
  ScrollView,
  Text,
  View,
  StyleSheet,
  Image,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import * as SQLite from 'expo-sqlite';
import { useState, useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';
import TaskInputField from './components/TaskInputField';
import TaskItem from './components/TaskItem';

let db = null;

async function getDb() {
  if (db === null) {
    db = await SQLite.openDatabaseAsync('correios');
  }
  return db;
}

const createTables = async () => {
  try {
    const database = await getDb();
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS entregas (
        id INTEGER PRIMARY KEY AUTOINCREMENT
      );
    `);
    console.log('tabela criada com sucesso');
  } catch (error) {
    console.log('erro ao criar a tabela ' + error.message);
  }
};

const gerarIdEntrega = async () => {
  try {
    const database = await getDb();
    const result = await database.runAsync('INSERT INTO entregas DEFAULT VALUES;');
    return result.lastInsertRowId;
  } catch (error) {
    console.log('erro ao gerar id da entrega ' + error.message);
  }
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  //permissão para acessar a câmera
  const [permissao, requestPermission] = useCameraPermissions();
  //referência para a lente da câmera
  const [cameraRef, setCameraRef] = useState(null);
  //define qual tipo de câmera, frontal ou selfie
  const [cameraType, setCameraType] = useState('back');

  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden');
    NavigationBar.setBehaviorAsync('overlay-swipe');
  }, []);

  useEffect(() => {
    async function iniciarBanco() {
      await createTables();
    }
    iniciarBanco();
  }, []);

  const addTask = async (task, photo) => {
    if (task == null || task.trim() === '') return;
    const id = await gerarIdEntrega();
    setTasks([...tasks, { id, task, photo: photo ?? null }]);
    Keyboard.dismiss();
  };

  const deleteTask = (deleteId) => {
    setTasks(tasks.filter((item) => item.id !== deleteId));
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      <Image
        source={require('./assets/Correios-Do-Brasil-Logo-Vector.svg-.png')}
        style={styles.logo}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: 100 }}>
        {tasks.map((task, index) => (
          <View key={task.id} style={styles.taskContainer}>
            <TaskItem
              index={index + 1}
              task={task.task}
              photo={task.photo}
              deleteTask={() => deleteTask(task.id)}
            />
          </View>
        ))}
      </ScrollView>
      <TaskInputField addTask={addTask} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: 50,
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  taskContainer: {
    marginTop: 10,
  },
  logo: {
    width: 420,
    height: 80,
  },
});