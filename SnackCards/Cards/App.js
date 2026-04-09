import { ScrollView, StyleSheet, Text, Image, View } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';



export default function App() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.bigtittle}>
          Top adaptaciones del trepa muros
        </Text>

        <Card style={styles.card}>
          <Image source={require('./assets/miles.png')} style={styles.image}/>
          <Text style={styles.tittle}>
          Homem-Aranha Miles Morales
          </Text>
          <Text style={styles.paragraph}>
          Apareceu pela primeira vez em Ultimate Fallout #4 
          (Agosto de 2011)
          </Text>     
        </Card>
        <Card style={styles.card}>
          <Image source={require('./assets/noir.png')} style={styles.image}/>
          <Text style={styles.tittle}>
          Homem-Aranha Noir
          </Text>
          <Text style={styles.paragraph}>
          Apareceu pela primeira vez em Spider-Man Noir #1
          </Text>     
        </Card>
        <Card style={styles.card}>
          <Image source={require('./assets/scarlet.png')} style={styles.image}/>
          <Text style={styles.tittle}>
          Homem-Aranha Escarlate
          </Text>
          <Text style={styles.paragraph}>
          Apareceu pela primeira vez na revista The Amazing Spider-Man nº. 149
          </Text>     
        </Card>
        <Card style={styles.card}>
          <Image source={require('./assets/2099.png')} style={styles.image}/>
          <Text style={styles.tittle}>
          Homem-Aranha 2099
          </Text>
          <Text style={styles.paragraph}>
          apareceu pela primeira vez em The Amazing Spider-Man #365 (agosto de 1992)
          </Text>     
        </Card>
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#960301',
    padding: 8,
  },
  card: {
    alignItems: 'center',
    marginBottom: 20,
    marginLeft: 10,
    marginRight: 10,
  },
  bigtittle: {
    marginBottom: 10,
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  tittle: {
    marginBottom: 10,
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  paragraph: {
    marginBottom: 24,
    fontSize: 18,
    textAlign: 'center',
  },
  image: {
    width: 200,
    height: 300,
    marginTop: 20,
    marginBottom: 20,
    alignSelf: 'center',
    borderWidth: 5,
  },
});
