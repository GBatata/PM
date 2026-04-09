import React, { useState } from 'react';
import { StyleSheet, Text, View , Image, TouchableOpacity, Modal} from 'react-native';


import { Card } from 'react-native-paper';
import { styles } from './CSS/styles';

const App = () => {
  const [M1visible, setM1Visible] = useState(false);
  const [M2visible, setM2Visible] = useState(false);
  const [M3visible, setM3Visible] = useState(false);
  const [M4visible, setM4Visible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.tittle}>
        Regras para o ambiente de trabalho
      </Text>
      <View style={styles.containerP}>
        <TouchableOpacity onPress={() => setM1Visible(true)}>
          <Image source={require('./assets/pc.png')} style={styles.image} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setM2Visible(true)}>
          <Image source={require('./assets/grrr.png')} style={styles.image} />
        </TouchableOpacity>
      </View>
      <View style={styles.containerP}>
        <TouchableOpacity onPress={() => setM3Visible(true)}>
          <Image source={require('./assets/haha.png')} style={styles.image} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setM4Visible(true)}>
          <Image source={require('./assets/eNe.png')} style={styles.image} />
        </TouchableOpacity>
      </View>

      <Modal style={styles.modal} visible={M1visible} transparent={true} onRequestClose={() => setM1Visible(false)}>
        <View style={styles.fundo}>
          <View style={styles.modal}>
            
            <TouchableOpacity style={styles.btnFechar} onPress={() => setM1Visible(false)}>
              <Text style={styles.btnTxt}>Fechar</Text>
            </TouchableOpacity>
            <Text style={styles.mTittle}>Sempre finja que está ocupado</Text>
            <Image source={require('./assets/tajoia.jpeg')} style={styles.mImage} />
          </View>
        </View>
      </Modal>

      <Modal style={styles.modal} visible={M2visible} transparent={true} onRequestClose={() => setM2Visible(false)}>
        <View style={styles.fundo}>
          <View style={styles.modal}>
            
            <TouchableOpacity style={styles.btnFechar} onPress={() => setM2Visible(false)}>
              <Text style={styles.btnTxt}>Fechar</Text>
            </TouchableOpacity>
            <Text style={styles.mTittle}>Tenha ódio do seu trabalho</Text>
            <Image source={require('./assets/tajoia.jpeg')} style={styles.mImage} />
          </View>
        </View>
      </Modal>

      <Modal style={styles.modal} visible={M3visible} transparent={true} onRequestClose={() => setM3Visible(false)}>
        <View style={styles.fundo}>
          <View style={styles.modal}>
            
            <TouchableOpacity style={styles.btnFechar} onPress={() => setM3Visible(false)}>
              <Text style={styles.btnTxt}>Fechar</Text>
            </TouchableOpacity>
            <Text style={styles.mTittle}>Delete a pasta 'system32' do coleguinha</Text>
            <Image source={require('./assets/tajoia.jpeg')} style={styles.mImage} />
          </View>
        </View>
      </Modal>

      <Modal style={styles.modal} visible={M4visible} transparent={true} onRequestClose={() => setM4Visible(false)}>
        <View style={styles.fundo}>
          <View style={styles.modal}>
            
            <TouchableOpacity style={styles.btnFechar} onPress={() => setM4Visible(false)}>
              <Text style={styles.btnTxt}>Fechar</Text>
            </TouchableOpacity>
            <Text style={styles.mTittle}>Faça piadas para atrapalhar seus coleguinhas</Text>
            <Image source={require('./assets/tajoia.jpeg')} style={styles.mImage} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
export default App;