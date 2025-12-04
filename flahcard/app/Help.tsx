import {View ,Text ,ScrollView , Button} from 'react-native'


export default function Help({ navigation} :any){
    return (
        <View>
            <Text>
                <h2>Help</h2>
            </Text>
            <Button title="click here"
            onPress={()=>navigation.navigate("Home")}
            />
            
        </View>
    )
}