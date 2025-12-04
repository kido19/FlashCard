import { StyleSheet , Text , View ,Button ,TouchableOpacity,TextInput , FlatList , ImageBackground } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient"

import Styles from "./styles";
import { ScrollView } from "react-native-gesture-handler";





type Flash = {
    id:string;
    question : string;
    answer: string;
}

export default function geo({ navigation }:any){

    const [geoItem , setGeoItem] = useState([
        {id:1 , question:"How many continentos do we have?" ,answer:7},
        {id:2 , question:"Which continent is have more population?" , answer:"Asia"}
    ]);

    const [revealed, setRevealed] = useState([]);
    const [showInputs , setShowInputs] = useState(false);


    const [currentPage , setCurrentPage] = useState(1);
    const itemPerPage = 1;
    const totalPage = Math.ceil(geoItem.length/itemPerPage);

    const startIndex = (currentPage - 1)* itemPerPage;
    const endIndex = startIndex + itemPerPage;
    const currentItems = geoItem.slice(startIndex , endIndex);

    const [question , setQuestion] = useState("");
    const [answer , setAnswer] = useState("");
    const [isEditing , setIsEditing] = useState(false);
    const [editId , setEditId] = useState<string |null>(null);

    useEffect(()=>{
        const loadingData = async ()=>{
        const saveData =  await AsyncStorage.getItem("QA");
        if(saveData){
            setGeoItem(JSON.parse(saveData))
        }
        }
        loadingData();
    }, [])

    const savingData = async (item:any)=>{
        try{
             await AsyncStorage.setItem("QA" , JSON.stringify(item));
             console.log("Item successfully saved");
        }catch(e){
            console.log("Error in saving data" , e)
        }
    }

    const adding = ()=>{
        if(question.trim()==="" || answer.trim()===""){
            return;
        }

        const newGeo = {
            id:Date.now().toString(),
            question,
            answer,
        }

        const updatedGeo = [...geoItem , newGeo];
        setGeoItem(updatedGeo);
        savingData(updatedGeo);
        setShowInputs(false);
        setQuestion("");
        setAnswer("");
    }

    const startEdit= (flash : Flash)=>{
        setQuestion(flash.question.toString());
        setAnswer(flash.answer.toString());
        setIsEditing(true);
        setEditId(flash.id.toString());
    }

    const updateEdit =()=>{
        if(!editId){
            return;
        }

        const updatedGeo = geoItem.map((flash)=>
        flash.id.toString() === editId ? {...flash , question ,answer}:flash
        );

        setIsEditing(false);
        setGeoItem(updatedGeo);
        savingData(updatedGeo);
        setShowInputs(false);
        setQuestion("");
        setAnswer("");
        setEditId(null);

    }

    const deleting=(id:string)=>{
        const updatedGeo = geoItem.filter(flash=>flash.id.toString()!==id);
        setGeoItem(updatedGeo);
        savingData(updatedGeo);
    }


    const handleShowAnswer = (id: string) => {
        if (revealed.includes(id)) {
          setRevealed(revealed.filter((item) => item !== id));
        } else {
          setRevealed([...revealed, id]);
        }
      };


      
  const handleButtonPress = () => {
    // If inputs are not shown yet, show them
    if (!showInputs) {
      setShowInputs(true);
      return;
    }

    // If inputs are shown, perform add or update
    if (isEditing) {
      updateEdit();
    } else {
      adding();
    }
  };

    return(
      <ScrollView>
      <ImageBackground
        source={require("@/assets/images/purple2.png")}
        resizeMode="cover"
        style={{
          height:"100%",
          width:"100%"
        }}
      >


      <View style={Styles.container}>
            
              <View style={Styles.head}>
                <Text style={{color:"white" , fontSize:24 , fontFamily:"Georgia"}}>Wellcome to Our Geography Questions</Text>
              </View>
             <View style={Styles.flatStyle}>
            <FlatList
              data={currentItems}
              keyExtractor={(item)=>item.id.toString()}
              renderItem={({item})=>{
                return(
                <View style={Styles.flat}>
                  <View  style={Styles.con}>

              <Text style={{ color: "white" , fontSize:18, fontWeight:"400" , fontFamily:"Georgia"}}>📝❓Question:  {item.question} 🔒</Text>
              </View>

            

                        <TouchableOpacity style={Styles.button} onPress={() => handleShowAnswer(item.id)}>
                          <Text style={{ color: "white" , fontSize:18, fontWeight:"400" , fontFamily:"Georgia"}}>Show answer</Text>
                        </TouchableOpacity>
                        
                        {
                          revealed.includes(item.id) && (<Text style={{ color: "white" , fontSize:18, fontWeight:"400" , fontFamily:"Georgia"}}>🔓Answer:{item.answer}✅</Text>)
                        }

                

                  <View style={Styles.functionBtn}>

                  
                        {
                          showInputs && (
                            <>
                              <TextInput
                            placeholder="Enter question"
                            value={question}
                            onChangeText={setQuestion}
                            style={{backgroundColor:"transparent" , color:"rgba(226,201,158,0.4)" , borderColor:"rgba(226,201,158,0.4)", 
                              borderWidth:2,
                              borderRadius:6,
                              height:40,
                              fontSize:19,
                              fontFamily:"Georgia"
                            }}
                        />

                        <TextInput
                            placeholder="Enter answer"
                            value={answer}
                            onChangeText={setAnswer}
                            style={{backgroundColor:"transparent" , color:"rgba(226,201,158,0.4)" , borderColor:"rgba(226,201,158,0.4)", 
                              borderWidth:2,
                              borderRadius:6,
                              height:40,
                              fontSize:19,
                              fontFamily:"Geogia"
                            }}
                        />
                            </>
                          )
                        }
                      
                      <TouchableOpacity style={Styles.buttonBtn}
                    onPress={handleButtonPress} 
                  >{  !showInputs
                    ? isEditing
                      ? "Edit Flashcard"
                      : "Add Flashcard"
                      
                    : isEditing
                    ? "Update"
                    : "Add"}</TouchableOpacity>
                                <TouchableOpacity style={Styles.buttonBtn} onPress={()=>startEdit(item)}><Text>Edit</Text></TouchableOpacity>
                                <TouchableOpacity style={Styles.buttonBtn} onPress={()=>deleting(item.id.toString())}><Text>Delete</Text></TouchableOpacity>
                                </View>
                                
                                </View>
                                );

                                
                          }}             
                        />

                        <View style={Styles.functionsBtn}>

                       
                        <TouchableOpacity
                      style={[ Styles.navigateBtn,currentPage === 1 && Styles.disabled ]}
                      onPress={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <Text style={{ fontSize:20 , fontFamily:"Georgia"}}>Prev</Text>
                    </TouchableOpacity>

                    <Text style={{ color: "white" , fontSize:18 , fontFamily:"Georgia"}}>
                      Page {currentPage} of {totalPage}
                    </Text>

                    <TouchableOpacity
                      style={[Styles.navigateBtn,currentPage === totalPage && Styles.disabled ] }
                      onPress={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPage}       
                    >
                      <Text style={{color:"white" , fontSize:20,fontFamily:"Georgia"}}>Next</Text>
                    </TouchableOpacity> 
                    </View>   
                    
                    </View>
                    <TouchableOpacity
                     style={Styles.buttonBtn}
                     onPress={()=>navigation.goBack("Home")}>
                      <Text>Go back</Text>
                      </TouchableOpacity> 
       

        </View>
        </ImageBackground>
        </ScrollView>

    )
}

const styles = StyleSheet.create({
    
    whole: {
      display: "flex",
      alignItems: "center",
      marginTop: 200
    },
    btn:{
      backgroundColor:"lightgreen",
      alignItems:"center",
      marginTop:9,
      height:30,
      fontSize: 24,
      fontWeight: "bold",
      textAlign: "center"   
     },
    whole2:{
          //flex: 1,
          justifyContent: "center",
          alignItems: "center",
          marginTop: 170,
          backgroundColor:"#8077A8",
          backgroundClip:"blue"
        },

        // forView:{
        //   backgroundColor:"#4433",
        // }
      
  })

  