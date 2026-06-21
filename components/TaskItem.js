import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function TaskItem(props) {
  return (
    <View style={styles.container}>
      <View style={styles.indexContainer}>
        {props.photo ? (
          <Image source={{ uri: props.photo }} style={styles.indexPhoto} />
        ) : (
          <Text style={styles.index}>{props.index}</Text>
        )}
      </View>
      <View style={styles.taskContainer}>
        <Text style={styles.task}>{props.task}</Text>
        <TouchableOpacity
          style={styles.delete}
          onPress={() => props.deleteTask()}>
          <MaterialIcons name="delete" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 5,
    alignItems: 'center',
  },
  indexContainer: {
    backgroundColor: '#2B489A',
    borderRadius: 12,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    overflow: 'hidden',
  },
  index: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  indexPhoto: {
    width: 50,
    height: 50,
    borderRadius: 12,
  },
  taskContainer: {
    backgroundColor: '#2B489A',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 12,
    minHeight: 50,
  },
  task: {
    color: '#fff',
    fontSize: 16,
    flexShrink: 1,
  },
  delete: {
    marginLeft: 10,
    color: '#F7CE1C',
  },
});