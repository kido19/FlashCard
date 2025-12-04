import { Stack } from "expo-router";
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StyleSheet } from "react-native";
const Drawer = createDrawerNavigator();

import geo from "./geo";
import General from "./general";
import Home from "./home";
import Some from "./some";
import Help from "./Help";
import Maths from "./math";
import Excercise from "./excercise";

export default function RootLayout() {
  return (
    // <Stack>
    //   <Stack.Screen name="index" options={{title:"Home"}}/>
    //   <Stack.Screen name="general" options={{title:"general"}}/>
    //   <Stack.Screen name= "Math" options={{title:"Maths"}}/>
    //   <Stack.Screen name="new" options={{title:"New"}}/>
    //   <Stack.Screen name="Excercise" options={{title :"excercise"}}/>
    //   <Stack.Screen name="Geo" options={{title:"geo"}}/>
    // </Stack>

    <Drawer.Navigator  screenOptions={{
      drawerStyle: {
        backgroundColor: "rgb(58,52,91)", // Drawer background
        width: 250,
      },
      drawerActiveTintColor:"rgb(8, 9, 36)",
      drawerInactiveTintColor:"#6DA0E1",
      drawerActiveBackgroundColor:"rgba(222,193,219,0.3)",
      headerStyle:{
        backgroundColor:"rgb(58,52,91)"
      },
    
    headerTintColor: "#fff", // Header text color
    headerTitleStyle: {
      fontFamily: "Georgia",
      fontSize: 22,
    },
    drawerLabelStyle: {
      fontFamily: "Georgia",
      fontSize: 18,
    },
    }}>
        <Drawer.Screen name="Home" component={Home}/>
        <Drawer.Screen name="Geography" component={geo}/>
        <Drawer.Screen name="General knowlaged" component={General}/>
        <Drawer.Screen name="Some" component={Some}/>
        <Drawer.Screen name="Maths" component={Maths}/>
        <Drawer.Screen name="Excercise" component={Excercise}/>
        <Drawer.Screen name="Help" component={Help}/>

    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  main:{
    backgroundColor:"blue",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  }
})