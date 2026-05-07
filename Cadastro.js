import { Text, View, Button, TextInput } from 'react-native';
import { useState } from 'react';
import styles from './homeStyles';

export default function Cadastro() {

  const [nomeAnimal, setNomeAnimal] = useState('');
  const [especie, setEspecie] = useState('');
  const [idade, setIdade] = useState('');
  const [sexo, setSexo] = useState('');
  const [mensagem, setMensagem] = useState('');

  function validar() {

    if (nomeAnimal === '') {
      alert('Digite o nome do animal!');
      return;
    }

    if (especie === '') {
      alert('Digite a espécie!');
      return;
    }

    if (idade === '') {
      alert('Digite a idade!');
      return;
    }

    if (sexo === '') {
      alert('Digite se é macho ou fêmea!');
      return;
    }

    setMensagem(
      `Animal cadastrado:\n
Nome: ${nomeAnimal}
Espécie: ${especie}
Idade: ${idade}
Sexo: ${sexo}`
    );
  }

  return (
    <View style={styles.container}>

      <Text>Cadastro de Animal</Text>

      <TextInput
        placeholder="Nome do animal"
        value={nomeAnimal}
        onChangeText={setNomeAnimal}
        style={{ borderWidth: 1, padding: 10, margin: 10 }}
      />

      <TextInput
        placeholder="Espécie"
        value={especie}
        onChangeText={setEspecie}
        style={{ borderWidth: 1, padding: 10, margin: 10 }}
      />

      <TextInput
        placeholder="Idade"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, margin: 10 }}
      />

      <TextInput
        placeholder="Macho ou Fêmea"
        value={sexo}
        onChangeText={setSexo}
        style={{ borderWidth: 1, padding: 10, margin: 10 }}
      />

      <Button
        title="Enviar"
        onPress={validar}
      />

      <Text>{"\n" + mensagem}</Text>

    </View>
  );
}