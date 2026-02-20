import { StyleSheet , Text , View } from "react-native";
import { Provider } from "react-redux";
import { store } from "./src/redux/store/store";
import HomeScreen from "./src/screens/HomeScreen";

const App = () => {
  return(
    <Provider store={store}>
      <View>
        <HomeScreen />
      </View>
    </Provider>
  )
}


const styles = StyleSheet.create({})
export default App;