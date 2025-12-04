import {View, Text , Button} from 'react-native'
import { useRouter } from 'expo-router';

export default function Some({navigation}:any){
    const router = useRouter();
    return(
        <View>
            <Text>Hey
            {/* <Button title="Go Back" onPress={() => router.back()} /> */}
            <Button title='go back' 
            onPress={()=>navigation.goBack()}
            />
            </Text>
            <Button
        title="Open Drawer"
        onPress={() => navigation.openDrawer()}
      />
        </View>
    )
}