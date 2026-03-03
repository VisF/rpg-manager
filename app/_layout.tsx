import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { initDatabase } from '../insfrastructure/database/migrations/migrations';

export default function RootLayout() {

  useEffect(() => {
    const setup = async () => {
      await initDatabase();
      console.log("Base inicializada");
    };

    setup();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="npc/index" options={{ title: 'NPCs' }} />
      <Stack.Screen name="npc/create" options={{ title: 'Crear NPC' }} />
    </Stack>
  );
}