// import React, { useState, useEffect } from "react";
// import { View, Text, TextInput, Button } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// export default function EditSpecificField() {
//   const [user, setUser] = useState({ name: "", age: "", city: "" });
//   const [editField, setEditField] = useState(""); // Which field we're editing
//   const [editValue, setEditValue] = useState(""); // New value for that field

//   // 🔹 Load saved data when app starts
//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const jsonValue = await AsyncStorage.getItem("userProfile");
//         if (jsonValue) {
//           setUser(JSON.parse(jsonValue));
//         }
//       } catch (e) {
//         console.log("❌ Error loading", e);
//       }
//     };
//     loadUser();
//   }, []);

//   // 💾 Save updated data
//   const saveUser = async (updatedUser) => {
//     try {
//       await AsyncStorage.setItem("userProfile", JSON.stringify(updatedUser));
//       setUser(updatedUser);
//       console.log("✅ User updated successfully!");
//     } catch (e) {
//       console.log("❌ Error saving", e);
//     }
//   };

//   // ✏️ Start editing a specific field
//   const startEdit = (field) => {
//     setEditField(field);
//     setEditValue(user[field]);
//   };

//   // ✅ Confirm edit
//   const confirmEdit = () => {
//     const updated = { ...user, [editField]: editValue };
//     saveUser(updated);
//     setEditField("");
//     setEditValue("");
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       <Text style={{ fontSize: 22, fontWeight: "bold" }}>👤 User Profile</Text>

//       <View style={{ marginVertical: 10 }}>
//         <Text>Name: {user.name}</Text>
//         <Button title="Edit Name" onPress={() => startEdit("name")} />
//       </View>

//       <View style={{ marginVertical: 10 }}>
//         <Text>Age: {user.age}</Text>
//         <Button title="Edit Age" onPress={() => startEdit("age")} />
//       </View>

//       <View style={{ marginVertical: 10 }}>
//         <Text>City: {user.city}</Text>
//         <Button title="Edit City" onPress={() => startEdit("city")} />
//       </View>

//       {editField ? (
//         <View style={{ marginTop: 20 }}>
//           <Text>Editing {editField.toUpperCase()}:</Text>
//           <TextInput
//             value={editValue}
//             onChangeText={setEditValue}
//             style={{
//               borderWidth: 1,
//               padding: 5,
//               marginVertical: 10,
//               borderColor: "gray",
//             }}
//           />
//           <Button title="Save Changes" onPress={confirmEdit} />
//         </View>
//       ) : null}
//     </View>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// export default function SaveManyItems() {
//   const [item, setItem] = useState(""); // Input value
//   const [list, setList] = useState([]); // List of all saved items

//   // 🔹 Load all items from AsyncStorage when the app starts
//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const savedData = await AsyncStorage.getItem("myItems");
//         if (savedData) {
//           setList(JSON.parse(savedData)); // convert JSON back to array
//         }
//       } catch (e) {
//         console.log("Error loading data:", e);
//       }
//     };
//     loadData();
//   }, []);

//   // 🔹 Save the list to AsyncStorage
//   const saveData = async (newList) => {
//     try {
//       await AsyncStorage.setItem("myItems", JSON.stringify(newList));
//     } catch (e) {
//       console.log("Error saving data:", e);
//     }
//   };

//   // 🔹 Add a new item
//   const addItem = () => {
//     if (item.trim() === "") return; // prevent empty items
//     const newList = [...list, { id: Date.now().toString(), text: item }];
//     setList(newList); // update UI
//     saveData(newList); // save to AsyncStorage
//     setItem(""); // clear input
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>📋 My Saved Items</Text>

//       <TextInput
//         placeholder="Enter new item"
//         value={item}
//         onChangeText={setItem}
//         style={styles.input}
//       />

//       <Button title="Add Item" onPress={addItem} />

//       <FlatList
//         data={list}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <View style={styles.listItem}>
//             <Text style={styles.itemText}>{item.text}</Text>
//           </View>
//         )}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: "#f8f8f8",
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 20,
//     textAlign: "center",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#aaa",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 10,
//     backgroundColor: "white",
//   },
//   listItem: {
//     backgroundColor: "#fff",
//     padding: 15,
//     borderRadius: 10,
//     marginVertical: 5,
//     borderColor: "#ddd",
//     borderWidth: 1,
//   },
//   itemText: {
//     fontSize: 16,
//   },
// });

import { Text , View , TextInput , TouchableOpacity, FlatList , Button} from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

  type Person ={
    id:String;
    name:String;
    age:number;
  };

export default function exc({navigation}:any){
    const [item,setItem] = useState([
      {id:1 , name:"kidist" , age:21},
      {id:2 , name:"eyu" , age:23}
    ]);

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [isEditing,setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    useEffect(()=>{
      const loadDatas = async()=>{
        const savedData =await AsyncStorage.getItem("personList");
        if(savedData){
          setItem(JSON.parse(savedData))
        }
      }
      loadDatas();
    }, [])
  

    const saveData = async (newList:any) => {
      try {
        await AsyncStorage.setItem("personList", JSON.stringify(newList));
        console.log("✅ Saved successfully!");
      } catch (e) {
        console.log("Error saving data:", e);
      }
    };

    const addPerson = () =>{
      if (name.trim() === "" || age.trim() === ""){
        return;
      }

      const newPerson = {
        id : Date.now().toString(),
        name,
        age:parseInt(age),
      }

      const updatedList = [...item , newPerson];
      setItem(updatedList);
      saveData(updatedList);

      setName("");
      setAge("");
    }

    const startEdit = (person : Person)=>{
      setName(person.name.toString());
      setAge(person.age.toString());
      setIsEditing(true);
      setEditId(person.id.toString());
    }

    const updatePerson = ()=>{
      if(!editId) return;

      const updatedList = item.map((person)=>
        person.id.toString() === editId?{...person,name,age:parseInt(age)}:person
    
    );
      setItem(updatedList);
      saveData(updatedList);

      setAge("");
      setName("");
      setEditId(null);
      setIsEditing(false);
    };

    const deletePerson=(id:String)=>{
      const updatedList = item.filter(person=>person.id.toString() !==id);
      setItem(updatedList);
      saveData(updatedList)
    }

    return(
      <View>
        <TextInput
          placeholder="Enter name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Enter age"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />
{isEditing?(<Button title="update" onPress={updatePerson}/>):
(<Button title="Add" onPress={addPerson}/>)}
        <FlatList
          data={item}
          keyExtractor={(item)=>item.id.toString()}
          renderItem={({item,index})=>{
            return (
              <View>
                <Text>name: {item.name}</Text>
                <Text>age: {item.age}</Text>
                  <TouchableOpacity onPress={()=>startEdit(item)}>
                    <Text>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={()=>deletePerson(item.id.toString())}>Delete</TouchableOpacity>
              </View>
            );
          }}

          
        />
                            <Button title="back" onPress={()=>navigation.goBack("Home")}/> 

      </View>
    )
}

