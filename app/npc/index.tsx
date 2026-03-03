import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Button, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { getAllNpcs } from '../../src/database/repositories/npcRepository';

export default function NpcListScreen() {

  const router = useRouter();
  const [npcs, setNpcs] = useState<any[]>([]);

  const loadNpcs = async () => {
    const data = await getAllNpcs();
    setNpcs(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadNpcs();
    }, [])
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>

      <Button
        title="Crear NPC"
        onPress={() => router.push('/npc/create')}
      />

      <FlatList
        data={npcs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              padding: 15,
              borderBottomWidth: 1,
              borderColor: '#ccc'
            }}
            onPress={() => router.push(`/npc/edit?id=${item.id}`)}
          >
            <Text style={{ fontSize: 18 }}>
              {item.name}
            </Text>
            <Text>
              Nivel: {item.level}
            </Text>
            <Text>STR: {item.fuerza}</Text>
            <Text>DEX: {item.destreza}</Text>
            <Text>CON: {item.constitucion}</Text>
            <Text>INT: {item.inteligencia}</Text>
            <Text>WIS: {item.sabiduria}</Text>
            <Text>CHA: {item.carisma}</Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}