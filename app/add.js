import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { addExercise } from '../data/store';

export default function Add() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [time, setTime] = useState('');
  const [desc, setDesc] = useState('');
  const [image, setImage] = useState('');

  const handleSave = () => {
    const newExercise = {
      id: Date.now().toString(),
      name,
      time,
      level: 'Custom',
      image: image || 'https://via.placeholder.com/150',
      description: desc
    };

    addExercise(newExercise);
    router.push('/');
  };

  return (
    <View style={styles.container}>

      {/* BACK BUTTON */}
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Add Exercise</Text>

      {image !== '' && (
        <Image source={{ uri: image }} style={styles.preview} />
      )}

      <TextInput
        placeholder="Image URL"
        placeholderTextColor="#777"
        style={styles.input}
        value={image}
        onChangeText={setImage}
      />

      <TextInput
        placeholder="Exercise Name"
        placeholderTextColor="#777"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Duration"
        placeholderTextColor="#777"
        style={styles.input}
        value={time}
        onChangeText={setTime}
      />

      <TextInput
        placeholder="Description"
        placeholderTextColor="#777"
        style={[styles.input, { height: 100 }]}
        multiline
        value={desc}
        onChangeText={setDesc}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  back: {
    color: '#ff7e00',
    fontSize: 30
  },

  title: {
    color: '#ff7e00',
    fontSize: 26,
    marginVertical: 10
  },

  preview: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 10
  },

  input: {
    backgroundColor: '#1c1c1c',
    color: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },

  saveBtn: {
    backgroundColor: '#1c1c1c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },

  saveText: {
    color: '#ff7e00'
  }
});