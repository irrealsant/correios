import {
  Keyboard,
  ScrollView,
  View,
  StyleSheet,
  Image,
} from 'react-native';
import * as SQLite from 'expo-sqlite';
import { useState, useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';
import TaskInputField from './components/TaskInputField';
import TaskItem from './components/TaskItem';

let db = null;

async function getDb() {
  if (db === null) {
    db = await SQLite.openDatabaseAsync('correios_sixseven');
  }
  return db;
}

const createTables = async () => {
  try {
    const database = await getDb();
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS entregas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        task TEXT NOT NULL,
        photo TEXT
      );
    `);
    console.log('tabela criada com sucesso');
  } catch (error) {
    console.log('erro ao criar a tabela ' + error.message);
  }
};

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    NavigationBar.setVisibilityAsync('hidden');
    NavigationBar.setBehaviorAsync('overlay-swipe');
  }, []);

  useEffect(() => {
    async function iniciarBanco() {
      await createTables();
      await getTasks();
    }
    iniciarBanco();
  }, []);

  const getTasks = async () => {
    try {
      const database = await getDb();
      const results = await database.getAllAsync(
        'SELECT * FROM entregas ORDER BY id DESC'
      );
      console.log('entregas carregadas com sucesso');
      setTasks(results);
    } catch (error) {
      console.log('erro ao buscar as entregas ' + error.message);
    }
  };

  const addTask = async (task, photo) => {
    if (task == null || task.trim() === '') {
      alert("Entre com o local de entrega");
      return;
    }
    
    try {
      const database = await getDb();
      await database.runAsync(
        'INSERT INTO entregas (task, photo) VALUES (?, ?)',
        [task.trim(), photo ?? null]
      );
      
      console.log('entrega adicionada com sucesso');
      Keyboard.dismiss();
      
      await getTasks();
    } catch (error) {
      console.log('erro na inserção da entrega ' + error.message);
    }
  };

  const deleteTask = async (deleteId) => {
    try {
      const database = await getDb();
      await database.runAsync(
        'DELETE FROM entregas WHERE id = ?',
        [deleteId]
      );
      
      console.log('entrega deletada com sucesso');
      await getTasks();
    } catch (error) {
      console.log('erro ao deletar a entrega ' + error.message);
    }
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