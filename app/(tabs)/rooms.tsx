import React, { useState, useEffect } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ROOMS, Room } from '@/constants/rooms';

export default function RoomsScreen() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterFree, setFilterFree] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // simulate loading from local source
    const t = setTimeout(() => {
      setRooms(ROOMS);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const visibleRooms = filterFree ? rooms.filter(r => r.isFree) : rooms;

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Carregando salas...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">Salas</ThemedText>
        <TouchableOpacity onPress={() => setFilterFree(s => !s)} style={styles.filterBtn}>
          <Text style={{ color: '#fff' }}>{filterFree ? 'Somente livres' : 'Mostrar todas'}</Text>
        </TouchableOpacity>
      </View>

      {visibleRooms.length === 0 ? (
        <View style={styles.empty}>
          <ThemedText>Nenhuma sala encontrada</ThemedText>
        </View>
      ) : (
        <FlatList
          data={visibleRooms}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.card, { backgroundColor: item.isFree ? '#DFF2E8' : '#FFECEC' }]}
              onPress={() => router.push({ pathname: '/(tabs)/rooms/' + item.id })}
            >
              <ThemedText type="subtitle">{item.name}</ThemedText>
              <ThemedText>{item.location} • {item.capacity} lugares</ThemedText>
            </TouchableOpacity>
          )}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  filterBtn: { backgroundColor: '#2196F3', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { padding: 12, borderRadius: 8, marginBottom: 8 },
});
