import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, FlatList, Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  conteiner: {
    backgroundColor: "#eeedeb",
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 10,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: "#35797d",
  },
  texto: {
    fontSize: 16,
    fontStyle: 'italic',
    color: "#35797d",
  },
  descricao: {
    fontSize: 16,
    fontStyle: 'italic',
    color: "#35797d",
  },
  list: {
    flex: 1,
    width: "100%",
    gap: 10,
  },
  item: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    margin: 6,
    padding: 20,
    backgroundColor: "#f9c",
    borderRadius: 8,
    marginBottom: 10,
  },
  imagem: {
    width: "100%",
    height: 200,
    margin: 10,
  },
  botoes: {
    width: "100%",
    flex: 1,
    flexDirection: "row",
    justifyContent: 'flex-end',
    gap: 10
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

export default function Index() {
  const url = "https://techman-api-2025.vercel.app/"
  const [equipamentos, setEquipamentos] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [comentarios, setComentarios] = useState(null);

  useEffect(() => {
    fetch(url + "equipamento")
      .then(response => response.json())
      .then(response => setEquipamentos(response))
      .catch(err => console.error(err));
  }, []);

  function exibirComentario(equipamento: Number) {
    fetch(url + "comentario/equipamento/" + equipamento)
      .then(response => response.json())
      .then(response => {
        setComentarios(response);
        setModalVisible(true);
      })
      .catch(err => console.error(err));
  }

  function sair() {
    router.replace('/');
  }

  return (
    <View
      style={styles.conteiner}
    >
      <Text style={styles.titulo}>Techman Comum</Text>
      <FlatList
        style={styles.list}
        data={equipamentos}
        renderItem={({ item }) => (<View>
          <Image style={styles.imagem} source={item.imagem.slice(0, 3) == 'htt' ? item.imagem : 'https://github.com/wellifabio/techman-web-2025/blob/main/assets/' + item.imagem + '?raw=true'} />
          <Text style={styles.texto}>Equipamento: {item.equipamento}</Text>
          <Text style={styles.descricao}>Descricao: {item.descricao}</Text>
          <View style={styles.botoes}>
            <Button color="#35797d" title="Comentarios" onPress={() => exibirComentario(item.id)} />
          </View>
        </View>)}
      />
      <Button color="#35797d" title="Sair" onPress={() => sair()} />
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <FlatList
              style={styles.list}
              data={comentarios}
              renderItem={({ item }) => (<View>
                <Text style={styles.texto}>Equipamento: {item.perfil == 2 ? 'ADMIN' : 'COMUM'}</Text>
                <Text style={styles.descricao}>Descricao: {item.comentario}</Text>
              </View>)}
            />
            <Button color="#35797d" title="Novo comentario" onPress={() => { }} />
            <Pressable style={styles.modalClose} onPress={() => { setModalVisible(false) }}>
              <Text style={{ color: '#35797d', fontWeight: 'bold' }}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
