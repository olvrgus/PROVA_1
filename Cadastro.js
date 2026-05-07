import { Text, View, Button, TextInput } from 'react-native';
import { useState } from 'react'
import styles from './homeStyles';

export default function Cadastro({ navigation, setUsuario }) {
  const [mensagem, setMensagem] = useState('');
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');

  function validar() {
    if (nome === '') {
      return <Text>("fasfasfasf")</Text>;
      return;
    }

    if (!email.includes("@")) {
      alert("Email inválido!");
      return;
    }

    if (telefone.length > 8) {
      alert("Telefone deve ter no maximo 8 caracteres!");
      return;
    }

    if (senha.length < 4) {
      alert("A senha deve ter pelo menos 4 dígitos!");
      return;
    }

    setUsuario({
    nome,
    idade,
    email,
    telefone,
    senha
  });

  alert("Usuário cadastrado com sucesso!");

  // voltar para login
  navigation.navigate('Login');

    // Se tudo estiver correto
    setMensagem(`Bem-vindo, ${nome}!`);
  }

  return (
    <View style={styles.container}>
      <Text>Bem-Vindo!</Text>
      <Text>{"\n"}{"\n"}{"\n"}</Text>

      <TextInput
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
         style={{borderWidth: 1, padding: 10, margin: 10}}
      />

      <TextInput
        placeholder="Digite sua idade"
        value={idade}
        onChangeText={setIdade}
         style={{borderWidth: 1, padding: 10, margin: 10}}
      />

      <TextInput
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
         style={{borderWidth: 1, padding: 10, margin: 10}}
      />

      <TextInput
        placeholder="Digite seu telefone"
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="numeric"
        style={{borderWidth: 1, padding: 10, margin: 10}}
      />

      <TextInput
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true} // DESAFIO resolvido (oculta a senha)
      />

      <Button 
        title='Enviar' 
        onPress={validar}
      />

      <Text>{"\n" + mensagem}</Text>
    </View>


  );
}