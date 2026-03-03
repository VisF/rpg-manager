import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { initDatabase } from './insfrastructure/database/migrations/migrations';
import { Npc } from './src/database/domain/Npc';
import { getAllNpcs, insertNpc } from './src/database/repositories/npcRepository';

export default function App() {

  const [npcs, setNpcs] = useState<Npc[]>([]);

  useEffect(() => {
    const setup = async () => {
      await initDatabase();

      // Insertamos uno solo si la tabla está vacía
      const existentes = await getAllNpcs();

      if (existentes.length === 0) {
        await insertNpc({
          nombre: "Vlad el Susurrador",
          raza: "Humano",
          clase: "Mago",
          alineamiento: "Neutral Malvado",
          nivel: 5,
          descripcion: "Ocultista obsesionado con vampiros."
        });
      }

      const lista = await getAllNpcs();
      setNpcs(lista);
    };

    setup();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20, marginTop: 50 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Lista de NPCs
      </Text>

      <FlatList
        data={npcs}
        keyExtractor={(item) => item.id?.toString() ?? Math.random().toString()}
        renderItem={({ item }) => (
          <View style={{
            padding: 15,
            marginBottom: 10,
            backgroundColor: '#ddd',
            borderRadius: 8
          }}>
            <Text style={{ fontWeight: 'bold' }}>
              {item.nombre}
            </Text>
            <Text>{item.raza} - {item.clase}</Text>
            <Text>Nivel {item.nivel}</Text>
          </View>
        )}
      />
    </View>
  );
}