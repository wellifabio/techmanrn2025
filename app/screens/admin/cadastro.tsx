import AsyncStorage from "@react-native-async-storage/async-storage";
import { Checkbox } from 'expo-checkbox';
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const styles = StyleSheet.create({
  conteiner: {
    backgroundColor: '#eeedeb',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: "#35797d"
  },
  texto: {
    fontSize: 16,
    color: "#35797d"
  },
  coluna: {
    width: "90%",
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    gap: 20,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  imagem: {
    width: '60%',
    height: 100,
    margin: 10
  },
  input: {
    width: "100%",
    borderColor: "#35797d",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    color: "#35797d",
  },
  checkbox: {
    margin: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalText: {
    marginBottom: 12,
    color: '#333',
  },
  modalClose: {
    marginTop: 8,
  }
});

export default function Cadastro() {
  const url = "https://techman-api-2025.vercel.app/"
  const [equipamento, setEquipamento] = useState("");
  const [imagem, setImagem] = useState("");
  const [descricao, setDescricao] = useState("");
  const [ativo, setAtivo] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  useEffect(() => {
    AsyncStorage.getItem('perfil')
      .then((perf) => {
        if (perf != null) {
          const perfil = isNaN(Number(perf)) ? perf : Number(perf);
          if (perfil == 2) {
            router.replace('/screens/admin');
          } else
            router.replace('/screens');
        } else {
          console.log('perfil não encontrado');
        }
      })
      .catch(err => console.error('error reading perfil from storage', err));
  }, []);

  function enviarFormulario() {
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"equipamento":"Teclado","imagem":"Teclado_Microsoft.png","descricao":"Teclado mecânico Microsoft","ativo":1}'
    };

    fetch(url + 'equipamento', options)
      .then(response => response.json())
      .then(response => console.log(response))
      .catch(err => console.error(err));
  }

  return (
    <View
      style={styles.conteiner}
    >
      <View style={styles.coluna}>
        <Text style={styles.titulo}>Cadastro de equipamento</Text>
        <TextInput
          placeholder="Digite o nome do equipamento"
          style={styles.input}
          value={equipamento}
          onChangeText={setEquipamento}
        />
        <TextInput
          placeholder="Digite a descricao equipamento"
          style={styles.input}
          value={descricao}
          onChangeText={setDescricao}
        />
        <TextInput
          placeholder="Digite a url da imagem"
          style={styles.input}
          value={imagem}
          onChangeText={setImagem}
        />
        <View style={styles.linha}>
          <Text style={styles.texto}>Ativo</Text>
          <Checkbox
            style={styles.checkbox}
            value={ativo}
            onValueChange={setAtivo}
            color={ativo ? '#35797d' : undefined}
          />
        </View>
        <Button color="#35797d" title="Enviar comentario" onPress={() => enviarFormulario()} />
      </View>
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>{modalMessage}</Text>
            <Pressable style={styles.modalClose} onPress={() => setModalVisible(false)}>
              <Text style={{ color: '#35797d', fontWeight: 'bold' }}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
