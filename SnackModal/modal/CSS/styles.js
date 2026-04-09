import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EBAD2A',
    fontFamily: 'Arial',
    padding: 8,
  },
  tittle: {
    color: '#fff',
    fontSize: 26,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 40,
  },
  mTittle: {
    fontSize: 26,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 5,
    border: 'white 5px solid',
  },
  mImage: {
    width: 50,
    height: 50,
  },
  containerP: {    
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  fundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modal: {
    backgroundColor: '#fff',
    padding: 30,
    margin: 30,
    borderRadius: 15,
  },
  btnFechar: {
    marginBottom: 10,
    width: 80,
  },
  btnTxt: {
    color: 'red',
    fontSize: 20,
  }
});