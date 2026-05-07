import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Login() {

  const [nomeAnimal, setNomeAnimal] = useState('');
  const [especie, setEspecie] = useState('');
  const [idade, setIdade] = useState('');
  const [sexo, setSexo] = useState('');

  const [animais, setAnimais] = useState([]);

  useEffect(() => {
    carregarAnimais();
  }, []);

  async function carregarAnimais() {

    try {

      const dados = await AsyncStorage.getItem('animais');

      if (dados != null) {
        setAnimais(JSON.parse(dados));
      }

    } catch (error) {
      console.log(error);
    }
  }

  async function cadastrar() {

    if (
      nomeAnimal === '' ||
      especie === '' ||
      idade === '' ||
      sexo === ''
    ) {
      alert('Preencha todos os campos!');
      return;
    }

    const novoAnimal = {
      id: Date.now().toString(),
      nomeAnimal,
      especie,
      idade,
      sexo
    };

    const novaLista = [...animais, novoAnimal];

    setAnimais(novaLista);

    await AsyncStorage.setItem(
      'animais',
      JSON.stringify(novaLista)
    );

    setNomeAnimal('');
    setEspecie('');
    setIdade('');
    setSexo('');
  }

  async function excluir(id) {

    const novaLista = animais.filter(
      item => item.id !== id
    );

    setAnimais(novaLista);

    await AsyncStorage.setItem(
      'animais',
      JSON.stringify(novaLista)
    );
  }

  return (

    <View
      style={{
        flex: 1,
        padding: 20,
        marginTop: 50
      }}
    >

      <Text
        style={{
          fontSize: 25,
          marginBottom: 20
        }}
      >
        Cadastro de Animal
      </Text>

      <TextInput
        placeholder="Nome do animal"
        value={nomeAnimal}
        onChangeText={setNomeAnimal}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10
        }}
      />

      <TextInput
        placeholder="Espécie"
        value={especie}
        onChangeText={setEspecie}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10
        }}
      />

      <TextInput
        placeholder="Idade"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10
        }}
      />

      <TextInput
        placeholder="Macho ou Fêmea"
        value={sexo}
        onChangeText={setSexo}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10
        }}
      />

      <Button
        title="Cadastrar"
        onPress={cadastrar}
      />

      <FlatList
        data={animais}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (

          <View
            style={{
              borderWidth: 1,
              padding: 10,
              marginTop: 15
            }}
          >

            <Text>
              Nome: {item.nomeAnimal}
            </Text>

            <Text>
              Espécie: {item.especie}
            </Text>

            <Text>
              Idade: {item.idade}
            </Text>

            <Text>
              Sexo: {item.sexo}
            </Text>

            <TouchableOpacity
              onPress={() => excluir(item.id)}
              style={{
                backgroundColor: 'red',
                padding: 10,
                marginTop: 10
              }}
            >

              <Text style={{ color: 'white' }}>
                Excluir
              </Text>

            </TouchableOpacity>

          </View>

        )}
      />

    </View>
  );
}