import { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";

import { Colors } from "../../constants/Colors";

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  pais:string;
  cantidad:number;
  imagen: any;
 
}

export default function Carrito() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === "dark" ? Colors.dark : Colors.light;

  const [productos, setProductos] = useState<Producto[]>([
    {
      id: 1,
      nombre: "Chetoos morados",
      descripcion: "botanas",
      precio: 10.99,
      pais:"Estados Unidos",
      cantidad:10,
      imagen: require("../../assets/images/Flama.png"),
    },
    {
      id: 2,
      nombre: "Coca cola ",
      descripcion: "refresco ",
      precio: 20.99,
      pais:"Estados Unidos",
      cantidad:10,
      imagen: require("../../assets/images/Coca.png"),
    },
    {
      id: 3,
      nombre: "Chetoos naranjas",
      descripcion: "botanas",
      precio: 30.99,
      pais:"Estados Unidos",
      cantidad:20,
      imagen: require("../../assets/images/Chetos.png"),
    },

     
    {
      id: 4,
      nombre: "Atún dolores",
      descripcion: "Perecederos",
      precio: 30.99,
      pais:"  Mexico",
      cantidad:20,
      imagen: require("../../assets/images/Atun.webp"),
    },





  ]);

  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const confirmarEliminacion = (producto: Producto) => {
    setProductoSeleccionado(producto);
    setModalVisible(true);
  };

  const eliminarProducto = () => {
    if (productoSeleccionado) {
      setProductos(productos.filter((p) => p.id !== productoSeleccionado.id));
      setModalVisible(false);
      setProductoSeleccionado(null);
    }
  };

  const calcularTotal = () => {
    return productos
      .reduce((total, producto) => total + producto.precio, 0)
      .toFixed(2);
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={styles.ViewTop}>
        <Text style={{ color: colors.text, fontSize: 52 }}>Carrito de compras</Text>
        {productos.length > 0 && (
          <Text style={{ color: colors.text, fontSize: 18, marginTop: 10 }}>
            Total: ${calcularTotal()}
          </Text>
        )}
      </View>

      {productos.length === 0 ? (
        <View style={styles.emptyCart}>
          <Text style={{ color: colors.text, fontSize: 18, textAlign: "center" }}>
            Tu carrito está vacío
          </Text>
        </View>
      ) : (
        productos.map((producto) => (
          <View key={producto.id} style={[styles.viewCard, { backgroundColor: colors.background }]}>
            <View style={styles.ImageContainer}>
              <Image source={producto.imagen} style={styles.productImage} />
            </View>
            <View style={styles.productDetails}>
              <Text style={[styles.productName, { color: colors.text }]}>{producto.nombre}</Text>
              <Text style={[styles.productDescription, { color: colors.text }]}>
                {producto.descripcion}
              </Text>
              <Text style={[styles.productPrice, { color: colors.text }]}>
                ${producto.precio.toFixed(2)}
              </Text>

              <View style={styles.buttonContainer}>
                <Pressable
                  style={({ pressed }) => [
                    styles.buttonDelete,
                    { backgroundColor: pressed ? "#66b3ff" : "#66b3ff" },
                  ]}
                  onPress={() => confirmarEliminacion(producto)}
                >
                 
                  <Text style={styles.buttonText}>Ver más detalles</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))
      )}

      {/* Modal personalizado */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            {productoSeleccionado && (
              <>
                <Image source={productoSeleccionado.imagen} style={styles.productImage} />
                <Text style={[styles.productName, { color: colors.text }]}>
                  {productoSeleccionado.nombre}
                </Text>
                <Text>Descripción</Text>
                <Text style={[styles.productPrice, { color: colors.text }]}>
                  {productoSeleccionado.descripcion}
                </Text>
                <Text>Precio</Text>
                <Text style={[styles.productPrice, { color: colors.text }]}>
                  ${productoSeleccionado.precio.toFixed(2)}
                </Text>
                   
                    <Text>Cantidad</Text>
                  <Text style={[styles.productPrice, { color: colors.text }]}>
                  {productoSeleccionado.cantidad}
                </Text>

                  <Text style={[styles.productPrice, { color: colors.text }]}>
                   {productoSeleccionado.pais}
                </Text>

                <View style={styles.buttonContainer}>
                  <Pressable
                    style={[styles.buttonDelete, { backgroundColor: "#FF0000" }]}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.buttonText}>Cancelar</Text>
                  </Pressable>

                 
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ViewTop: {
    marginTop: 200,
    marginLeft: 25,
    marginRight: 25,
  },
  emptyCart: {
    marginTop: 50,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  viewCard: {
    marginTop: 20,
    borderRadius: 10,
    marginLeft: 20,
    marginRight: 20,
    backgroundColor: "red",
    height: "auto",
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  ImageContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  productDetails: {
    flex: 2,
    paddingLeft: 15,
    justifyContent: "space-between",
  },
  productName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  productDescription: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 5,
    lineHeight: 20,
    color: "#666",
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonDelete: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    paddingHorizontal: 15,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  deleteIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  buttonAdd: {
    height: 40,
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    marginRight: 10,
    marginLeft: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    width: "80%",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});