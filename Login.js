import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';

export default function Login({ navigation, usuario }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function logar() {
         if (!usuario) {
            alert("Nenhum usuário cadastrado!");
            return;
        }

       if (email === usuario.email && senha === usuario.senha) {
                alert("Login correto!");
                navigation.navigate('Home'); // 🔥 aqui é o fluxo real
            } else {
                alert("Email ou senha inválidos!");
            }
            setEmail('');
            setSenha('');

    }

  return (
    <View style={{ padding: 20 }}>
      <Text>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Button title="Entrar" onPress={logar} />

      <Button
        title="Ir para Cadastro"
        onPress={() => navigation.navigate('Cadastro')}
      />
    </View>
  );
}