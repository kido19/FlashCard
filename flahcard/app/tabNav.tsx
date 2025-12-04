import { NavigationContainer } from '@react-navigation/native'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import * as React from 'react';
import Home from "./home";
import Help from "./Help";


const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

export default function tabNav(){
    <Tab.Navigator>
        <Tab.Screen name='Home' component={Home}/>
        <Tab.Screen name='Help' component={Help}/>
    </Tab.Navigator>
}