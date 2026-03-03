import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { insertNpc } from '../../src/database/repositories/npcRepository';

export default function CreateNpcScreen() {

  const router = useRouter();

  const [nombre, setNombre] = useState('');
  const [raza, setRaza] = useState('');
  const [clase, setClase] = useState('');
  const [nivel, setNivel] = useState('');
  const [fuerza, setFuerza] = useState('10');
  const [destreza, setDestreza] = useState('10');
  const [constitucion, setConstitucion] = useState('10');
  const [inteligencia, setInteligencia] = useState('10');
  const [sabiduria, setSabiduria] = useState('10');
  const [carisma, setCarisma] = useState('10');

  const handleCreate = async () => {
    await insertNpc({
      nombre,
      raza,
      clase,
      nivel: parseInt(nivel),
      fuerza: Number(fuerza),
      destreza: Number(destreza),
      constitucion: Number(constitucion),
      inteligencia: Number(inteligencia),
      sabiduria: Number(sabiduria),
      carisma: Number(carisma)
    });

    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20, marginTop: 50 }}>

      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Crear NPC
      </Text>

      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Raza"
        value={raza}
        onChangeText={setRaza}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Clase"
        value={clase}
        onChangeText={setClase}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Fuerza"
        value={fuerza}
        onChangeText={setFuerza}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <TextInput
        placeholder="Destreza"
        value={destreza}
        onChangeText={setDestreza}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <TextInput
        placeholder="Constitución"
        value={constitucion}
        onChangeText={setConstitucion}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <TextInput
        placeholder="Inteligencia"
        value={inteligencia}
        onChangeText={setInteligencia}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <TextInput
        placeholder="Sabiduría"
        value={sabiduria}
        onChangeText={setSabiduria}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <TextInput
        placeholder="Carisma"
        value={carisma}
        onChangeText={setCarisma}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <TextInput
        placeholder="Nivel"
        value={nivel}
        onChangeText={setNivel}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />
      
      <Button
        title="Guardar"
        onPress={handleCreate}
      />
    </View>
  );
}