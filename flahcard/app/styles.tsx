import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    //height:1000,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign:"center",
    display:"flex",
    gap:117,
    color:"white",
    fontSize:20,
    fontWeight:"bold",
    //textAlign:"center",
    // marginTop:20,
    // marginBottom:20,
    // marginLeft:20,
    // marginRight:20,
    padding:20,
    borderRadius:10,
  },
  functionBtn:{
    display:"flex",
    // flexDirection:"row",
    gap:29,
    //backgroundColor:"white"
  },
  flat:{
    gap:7,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign:"center",
    display:"flex",
    marginTop:60,
  },
  buttonBtn:{
    backgroundColor: 'rgb(91,97,178)',
    padding: 10,
    borderRadius: 165,
    width:250,
    alignItems:"center",
    
  },

  navigateBtn:{
    backgroundColor:"rgb(91,97,178)",
    borderRadius:2,
    borderColor:"red",
    alignItems:"center",
    color:"white",
    width:70,
    
  },
  con:{
   // backgroundColor: 'aqua',
    //display:"flex",
    // borderColor:"plum",
    fontFamily:"Georgia",
    //alignItems: 'center',
    justifyContent: 'center',
    borderRadius:2,
    //borderWidth: 1,
    //borderColor: "blue",
    borderStyle: "solid" 
    //marginBottom:900,
  },

  // showAnswerBtn:{
  //   backgroundColor:"#rgba(109,160,225,0.2)",
  //   borderRadius:2,
  //   borderColor:"red",
  //   alignItems:"center",
  //   //height:30,
  //  // width:120,
  //   justifyContent:"center",
  //   fontSize:24,
    
  // },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  button: {
    backgroundColor: 'rgb(91,97,178)',
    padding: 10,
    borderRadius: 165,
    width:250,
    alignItems:"center",
    marginBottom:20
   
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  functionsBtn:{
    display:"flex",
    flexDirection:"row",
    marginTop:25,
    marginBottom:30,
    alignItems:"center",
    justifyContent:"center",
    textAlign:"center",
   gap:80,
   fontSize:24
   // marginBottom:50,
  },

  flatStyle: {
    backgroundColor:"rgba(128, 119, 168, 0.6)",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    gap:10,
    //marginTop:10,
    height:480,
    width:400,
    borderRadius:20,
    
  },disabled: { 
    backgroundColor: "rgba(204, 204, 204,0.3)" 

  },
  head:{
    backgroundColor:"rgba(91,97,178,0.2)",
    marginTop:60,
    height:150,
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:18,
    width:"100%",
  },
  homeView:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    display:"flex",
    flexDirection:"column",
    marginTop:25,
    marginBottom:30,
    textAlign:"center",
   gap:20,
   fontSize:24,
   
   //backgroundColor: "rgba(0, 0, 0, 0.3)",
   
   
  },
  homeButton:{
    backgroundColor:"rgba(91,97,178,0.3)",
    width:"80%",
    height:"10%",
    borderRadius:165,
    //color:"#ddd"
    padding: 10,
    alignItems:"center",
    
  },
  buttonTxt:{
    backgroundColor:"rgba(91,97,178,0.3)",
    width:"80%",
    height:"10%",
    borderRadius:35,
  },

    draw:{
      backgroundColor:"plum"
    }
});

