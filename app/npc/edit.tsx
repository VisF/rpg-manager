import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, TextInput, View } from 'react-native';
import { getNpcById, updateNpc } from '../../src/database/repositories/npcRepository';

export default function EditNpcScreen() {

  const { id } = useLocalSearchParams();
  const router = useRouter();

    const [name, setName] = useState('');
    const [level, setLevel] = useState('');
    const [fuerza, setFuerza] = useState('10'); 
    const [destreza, setDestreza] = useState('10');
    const [constitucion, setConstitucion] = useState('10');
    const [inteligencia, setInteligencia] = useState('10');
    const [sabiduria, setSabiduria] = useState('10');
    const [carisma, setCarisma] = useState('10');

  useEffect(() => {
    const loadNpc = async () => {
      const npc = await getNpcById(Number(id));
      if (npc) {
        setName(npc.nombre ?? '');
        setLevel(npc.nivel?.toString() ?? '');
        setFuerza(npc.fuerza?.toString() ?? '10');
        setDestreza(npc.destreza?.toString() ?? '10');
        setConstitucion(npc.constitucion?.toString() ?? '10');
        setInteligencia(npc.inteligencia?.toString() ?? '10');
        setSabiduria(npc.sabiduria?.toString() ?? '10');
        setCarisma(npc.carisma?.toString() ?? '10');    
      }
    };

    loadNpc();
  }, []);

  const handleUpdate = async () => {
    await updateNpc(Number(id), name, Number(level), Number(fuerza), Number(destreza), Number(constitucion), Number(inteligencia), Number(sabiduria), Number(carisma));
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>

      <TextInput
        placeholder="Nombre"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <TextInput
        placeholder="Nivel"
        value={level}
        onChangeText={setLevel}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />
       <TextInput
        placeholder="Fuerza"
        value={fuerza}
        onChangeText={setFuerza}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />
         <TextInput
        placeholder="Destreza"
        value={destreza}
        onChangeText={setDestreza}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />
       <TextInput
        placeholder="Constitución"
        value={constitucion}
        onChangeText={setConstitucion}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />
       <TextInput
        placeholder="Inteligencia"
        value={inteligencia}
        onChangeText={setInteligencia}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />
       <TextInput
        placeholder="Sabiduría"
        value={sabiduria}
        onChangeText={setSabiduria}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />
       <TextInput
        placeholder="Carisma"
        value={carisma}
        onChangeText={setCarisma}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />


      <Button
        title="Guardar cambios"
        onPress={handleUpdate}
      />

    </View>
  );
}