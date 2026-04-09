import React, { useState } from 'react';
import { StyleSheet, View, TextInput, Button } from 'react-native';
import { styles } from './CSS/styles';


const App = () => {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState('');
  const [resultadoFinal, setResultadoFinal] = useState('');
  const [isDisabled, setIsDisabled] = useState(true);
  


  const calcularSoma = () => {

    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    if (!isNaN(num1) && !isNaN(num2)) {
      setResultado((num1 + num2).toString()); // Converte o resultado para string
      setIsDisabled(false);
    } else {
      setResultado('Entrada inválida');
    }
  };

  const calcularSub = () => {
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    if (!isNaN(num1) && !isNaN(num2)) {
      setResultado((num1 - num2).toString()); // Converte o resultado para string
      setIsDisabled(false);
    } else {
      setResultado('Entrada inválida');
    }
  };

  const calcularMulti = () => {
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    if (!isNaN(num1) && !isNaN(num2)) {
      setResultado((num1 * num2).toString()); // Converte o resultado para string
      setIsDisabled(false);
    } else {
      setResultado('Entrada inválida');
    }
  };

  const calcularDiv = () => {
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    if (!isNaN(num1) && !isNaN(num2)) {
      setResultado((num1 / num2).toString()); // Converte o resultado para string
      setIsDisabled(false);
    } else {
      setResultado('Entrada inválida');
    }
  };

  const mostrarResultado = () => {
    setResultadoFinal(resultado);
    setIsDisabled(!isDisabled);
  };


  

  

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
      />
      
      <Button title="Somar" onPress={calcularSoma}/>
      <Button title="Subitrair" onPress={calcularSub} />
      <Button title="Multiplicar" onPress={calcularMulti} />
      <Button title="Dividir" onPress={calcularDiv} />
      <Button title="Resultado" disabled={isDisabled} onPress={mostrarResultado} />

      <TextInput
        style={styles.input}
        placeholder="Resultado"
        value={resultadoFinal}
        editable={false} // Torna o campo somente leitura
      />

    </View>
  );
};



export default App;