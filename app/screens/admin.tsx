import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, FlatList, Image, StyleSheet, Text, View } from "react-native";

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
  botoes:{
    width:"100%",
    flex:1,
    flexDirection: "row",
    justifyContent:'flex-end',
    gap:10
  }
});

export default function Admin() {
  const url = "https://techman-api-2025.vercel.app/equipamento"
  const [equipamentos, setEquipamentos] = useState(null);
  useEffect(() => {
    fetch(url)
      .then(response => response.json())
      .then(response => setEquipamentos(response))
      .catch(err => console.error(err));
  }, []);

  function sair() {
    router.replace('/');
  }
  return (
    <View
      style={styles.conteiner}
    >
      <Text style={styles.titulo}>Techman Admin</Text>
      <FlatList
        style={styles.list}
        data={equipamentos}
        renderItem={({ item }) => (<View>
          <Image style={styles.imagem} source={item.imagem.slice(0, 3) == 'htt' ? item.imagem : 'https://github.com/wellifabio/techman-web-2025/blob/main/assets/' + item.imagem + '?raw=true'} />
          <Text style={styles.texto}>Equipamento: {item.equipamento}</Text>
          <Text style={styles.descricao}>Descricao: {item.descricao}</Text>
          <View style={styles.botoes}>
            <Button color="#35797d" title="Comentarios" onPress={() => { }} />
            <Button color="#35797d" title="Excluir" onPress={() => { }} />
          </View>
        </View>)}
      />
      <Button color="#35797d" title="Sair" onPress={() => sair()} />
    </View>
  );
}
