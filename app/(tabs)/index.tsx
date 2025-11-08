import useTheme from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const {toggleDarkMode} = useTheme();

  // const todos = useQuery(api.todos.getTodos)
  // console.log(todos);

  // const addTodo =useMutation(api.todos.addTodo);
  // const clearAllTodos =useMutation(api.todos.clearAllTodos);

  return (
    <View style={styles.container}>
      <Text style = {styles.content}>Edit app/index.tsx to edit this screen.</Text>
      <Text>Hi</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
          <Text>toggle the mode</Text>
      </TouchableOpacity>
      {/* <TouchableOpacity onPress={() => addTodo({text:"walk the dog"})}>
          <Text>Add a new todo</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => clearAllTodos()}>
          <Text>Clear all todos</Text>
      </TouchableOpacity> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        // backgroundColor: "#efe6ebff",
        gap: 10,
  },
  content: {
        fontSize: 22, 

  }
})
