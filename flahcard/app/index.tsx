import { Text, View  ,StyleSheet} from "react-native";
import {Link} from "expo-router"

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }} 
    
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      {/* <Link href={"/general"}>General Knowledge</Link>
      <Link href={"/math"}>Maths</Link>
      <Link href={"/new"}>New</Link>
      <Link href={"/excercise"}>Excersise</Link>
      <Link href={"/geo"}>Geo</Link> */}
    </View>
  );
}

const styles = StyleSheet.create({
  main:{
    backgroundColor:"blue"
  }
})