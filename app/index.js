import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { exercises } from '../data/store';

export default function Home() {
  const router = useRouter();
  const [data, setData] = useState(exercises);

  useFocusEffect(
    React.useCallback(() => {
      setData([...exercises]);
    }, [])
  );

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>FITNESS</Text>
        <Text style={styles.menu}>☰</Text>
      </View>

      <FlatList
        data={data}
        numColumns={2}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: '/detail', params: item })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />

            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.overlay}
            />

            <View style={styles.textBox}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.info}>
                {item.time} • {item.level}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => router.push('/add')}
      >
        <Text style={styles.addText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 10 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  title: {
    color: '#ff7e00',
    fontSize: 28,
    fontWeight: 'bold'
  },

  menu: {
    color: '#ff7e00',
    fontSize: 26
  },

  card: {
    flex: 1,
    margin: 8,
    borderRadius: 20,
    overflow: 'hidden'
  },

  image: { height: 180, width: '100%' },

  overlay: {
    position: 'absolute',
    bottom: 0,
    height: '100%',
    width: '100%'
  },

  textBox: {
    position: 'absolute',
    bottom: 10,
    left: 10
  },

  name: { color: '#fff', fontWeight: 'bold' },
  info: { color: '#ccc', fontSize: 12 },

  addBtn: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    backgroundColor: '#1c1c1c',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center'
  },

  addText: {
    color: '#ff7e00',
    fontSize: 30
  }
});