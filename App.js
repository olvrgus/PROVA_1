import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';

import Login from './Login';
import Cadastro from './Cadastro';
import Home from './Home';

const Stack = createNativeStackNavigator();


export default function App() {
  const [usuario, setUsuario] = useState(null);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen name="Login">
          {(props) => <Login {...props} usuario={usuario} />}
        </Stack.Screen>

        <Stack.Screen name="Cadastro">
          {(props) => <Cadastro {...props} setUsuario={setUsuario} />}
        </Stack.Screen>

        <Stack.Screen name="Home" component={Home} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}