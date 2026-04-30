import { useLocalSearchParams, useRouter } from 'expo-router';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function Detail() {
  const router = useRouter();
  const item = useLocalSearchParams();

  return (
    <ScrollView style={styles.container}>
      
      {/* BACK BUTTON */}
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>←</Text>
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={styles.image} />

      <Text style={styles.name}>{item.name}</Text>

      <View style={styles.row}>
        <Text style={styles.badge}>{item.time}</Text>
        <Text style={styles.badge}>{item.level}</Text>
      </View>

      <Text style={styles.heading}>Description</Text>
      <Text style={styles.desc}>{item.description}</Text>

      <Text style={styles.heading}>Tips</Text>
      <Text style={styles.desc}>
        Stay consistent, control breathing, and maintain posture.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  back: {
    color: '#ff7e00',
    fontSize: 30,
    marginBottom: 10
  },

  image: {
    height: 250,
    width: '100%',
    borderRadius: 15,
    marginBottom: 10
  },

  name: {
    color: '#ff7e00',
    fontSize: 26,
    fontWeight: 'bold'
  },

  row: {
    flexDirection: 'row',
    marginVertical: 10
  },

  badge: {
    color: '#ff7e00',
    marginRight: 15
  },

  heading: {
    color: '#ff7e00',
    marginTop: 10,
    fontSize: 18
  },

  desc: {
    color: '#ccc'
  }
});