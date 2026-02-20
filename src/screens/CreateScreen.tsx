import { useState } from "react";
import { FlatList, StyleSheet, Text, View, TextInput, Pressable } from "react-native";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { addItem, deleteItem, updateItem } from "../redux/slice/todoSlice";

const CreateScreen = () => {
  const dispatch = useAppDispatch();
  const data = useAppSelector((state) => state.todos.items);
  const [itemName, setitemName] = useState("");
  const [stockAmt, setstockAmt] = useState("");
  const [isEdit, setisEdit] = useState(false);
  const [editItemid, seteditItemid] = useState<number | null>(null);

  const addItemHandler = () => {
    const newItem = {
      id: Date.now(),
      name: itemName,
      stock: parseInt(stockAmt) || 0,
      unit: "kg",
    };
    dispatch(addItem(newItem));
    setitemName("");
    setstockAmt("");
    setisEdit(false);
  };

  const deleteItemHandler = (id: number) => {
    dispatch(deleteItem(id));
  };

  const editItemHandler = (item: any) => {
    setisEdit(true);
    setitemName(item.name);
    setstockAmt(item.stock.toString()); // ensure stock is text for input
    seteditItemid(item.id);
  };

  const updateItemHandler = () => {
    if (editItemid !== null) {
      const updatedItem = {
        id: editItemid,
        name: itemName,
        stock: parseInt(stockAmt) || 0,
        unit: "kg",
      };
      dispatch(updateItem(updatedItem));
    }
    setitemName("");
    setstockAmt("");
    setisEdit(false);
    seteditItemid(null);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an item name..."
        placeholderTextColor="#999"
        style={styles.input}
        value={itemName}
        onChangeText={(item) => setitemName(item)}
      />
      <TextInput
        placeholder="Enter a stock amount..."
        placeholderTextColor="#999"
        style={styles.input}
        value={stockAmt}
        onChangeText={(item) => setstockAmt(item)}
        keyboardType="numeric"
      />
      <Pressable
        style={styles.button}
        onPress={() => (isEdit ? updateItemHandler() : addItemHandler())}
      >
        <Text style={styles.btnText}>
          {isEdit ? "Update item in the stock" : "Add item in the stock"}
        </Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>
        <Text style={styles.headingText}>All items in the stock</Text>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                { backgroundColor: item.stock < 20 ? "#FFCCCC" : "#D7F6BFFF" },
              ]}
            >
              <Text style={styles.itemText}>{item.name}</Text>

              <View style={{ flexDirection: "row", gap: 20 }}>
                <Text style={styles.itemText}>{item.stock}</Text>
                <Pressable onPress={() => editItemHandler(item)}>
                  <Text style={[styles.itemText, { color: "blue" }]}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => deleteItemHandler(item.id)}>
                  <Text style={[styles.itemText, { color: "red" }]}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: "4%",
    gap: 10,
  },
  input: {
    borderWidth: 0.4,
    borderColor: "#D7F6BFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 6,
  },
  button: {
    backgroundColor: "#CABFEEFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
  headingText: {
    fontWeight: "500",
    fontSize: 16,
    marginVertical: 10,
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },
  itemText: {
    fontWeight: "400",
    fontSize: 15,
  },
});

export default CreateScreen;
