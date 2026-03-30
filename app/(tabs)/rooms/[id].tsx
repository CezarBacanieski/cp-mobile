import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ROOMS } from '@/constants/rooms';

export default function RoomDetail() {
  const { id } = useLocalSearchParams();
  const room = ROOMS.find(r => r.id === id);

  if (!room) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Sala não encontrada</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">{room.name}</ThemedText>
      <ThemedText style={{ marginTop: 8 }}>{room.location}</ThemedText>
      <ThemedText style={{ marginTop: 8 }}>{room.capacity} lugares</ThemedText>
      <ThemedText style={{ marginTop: 8 }}>
        {room.isFree ? 'Status: Livre' : 'Status: Ocupada'}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 } });
