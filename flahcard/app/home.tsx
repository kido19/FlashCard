import { Text, View  , Button ,TouchableOpacity,ScrollView , ImageBackground} from "react-native";
import {Link, Stack} from "expo-router"
import { useRouter } from "expo-router";
import styles from "./styles";

export default function Home({ navigation }: any) {

    const router = useRouter();
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
    <ImageBackground
        source={require("@/assets/images/purple2.png")}
        resizeMode="cover"
        style={{
           height:"100%",
           width:"100%",
          //flex:1
        }}
      >
    <View
      style={styles.homeView}
    >
    

       <Text style={{color:"#90D5FF" , fontFamily:"Georgia", fontSize:29}}>
        <Text>Kido Flashcard</Text>
        Hello 👋, Wellcome to our simple flashcard app 
       You can choose your choice from the below options
       </Text>
        
        <TouchableOpacity 
        style={styles.homeButton}
              onPress={()=>navigation.navigate("Some")}
        ><Text style={{fontFamily:"Georgia" , color:"White" , fontSize:20}}>Some</Text></TouchableOpacity>

        <TouchableOpacity
         style={styles.homeButton}
        onPress={()=>navigation.navigate("General knowlaged")}
        ><Text style={{          
          display:"flex",
          alignItems:"center",
        }}>General</Text></TouchableOpacity>

        <TouchableOpacity
         style={styles.homeButton}
        onPress={()=>navigation.navigate("Geography")}
        ><Text>Geography</Text></TouchableOpacity>

        <TouchableOpacity
         style={styles.homeButton}
        onPress={()=>navigation.navigate("Maths")}
        ><Text>Maths</Text></TouchableOpacity>

        <TouchableOpacity
         style={styles.homeButton}
        onPress={()=>navigation.navigate("Excercise")}
        ><Text >Excercise</Text></TouchableOpacity>

    </View>
    </ImageBackground>
    </ScrollView>
  );
}
