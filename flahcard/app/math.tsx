import {Text , View , FlatList, StyleSheet,TouchableOpacity} from "react-native";
import { useState } from "react";
import {IconButton, TextInput} from "react-native-paper";



export default function math(){
    //icon
    const [ data , setData]=useState([]);
    const [addAnswerItem, setAddAnswerItem] = useState("");
    const [addItem , setAddItem] = useState("");
    const [revealed, setRevealed]= useState([]);
    const [mdata, setMdata] = useState([
        {
            id:1 , question:"2+2" ,answer:"4"
        },
        {
            id:2 , question:"2*2" ,answer:"4"
        },
        {
            id:3 , question:"2/2" ,answer:"1"
        },
        {
            id:4 , question:"2-2" ,answer:"0"
        },
        {
            id:5 , question:"2+2" ,answer:"4"
        },
        {
            id:6 , question:"2+2" ,answer:"4"
        },
    ]);

    
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 1;
  const totalPage = Math.ceil(mdata.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = mdata.slice(startIndex, endIndex);

    
    const handleShowAnswer = (id:string)=>{
        if(revealed.includes(id)){
            setRevealed(revealed.filter((item)=>item !== id));
        }else{
            setRevealed([...revealed , id]);
        }
    }

    const adding = ()=>{

        // Fix: Add new item to mdata state correctly
        setMdata([
            ...mdata,
            {
                id: Date.now(), // id should be a number, not a string
                question: addItem,
                answer: addAnswerItem  // or provide a way to input answer
            }
        ]);
        setAddItem(""); // Optionally clear input after adding
        setAddAnswerItem("");
    }
   
    return(
        <View>            

            <Text>Maths</Text>
            <FlatList
                data={currentItems}
                keyExtractor={(item , index)=>item.id.toString()}
                renderItem={({item})=>{
                    return (

                        <View>
                            <Text>{item.question}</Text>
                            <TouchableOpacity onPress={() => handleShowAnswer(item.id)}>
                                <Text>Show Answer</Text>
                            </TouchableOpacity>


                            {revealed.includes(item.id) && (<Text>answer:{item.answer}</Text>)}

                            <TextInput
                                placeholder="Enter the question item"
                                value={addItem}
                                onChangeText={(userText) => setAddItem(userText)} />

                            <TextInput
                            placeholder="Enter the answer"
                            value={addAnswerItem}
                            onChangeText={(userText) => setAddAnswerItem(userText)}
                            />


                            <TouchableOpacity onPress={() => adding()}>
                                <Text>Add</Text>
                            </TouchableOpacity>
                            <IconButton icon="pencil" />
                            <IconButton icon="trash-can" />
                        </View>
                    );
                }}

            />

            <View>
                <TouchableOpacity
                  style={[currentPage === totalPage&& styles.disabled]}
                  onPress={()=>setCurrentPage(currentPage-1)}
                  disabled={currentPage===1}
                >
                    <Text>Prev</Text>
                </TouchableOpacity>
                <Text>
                    page {currentPage} of {totalPage}
                </Text>

                <TouchableOpacity
                    style={[currentPage === totalPage&& styles.disabled]}
                    onPress={()=>setCurrentPage(currentPage+1)}
                    disabled = {currentPage===totalPage}
                >
                    <Text>Next</Text>
                </TouchableOpacity>
            </View>
        </View>

    )
}

const styles = StyleSheet.create({
    disabled: { backgroundColor: "#ccc" },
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
      textAlign: "center"    }
  })