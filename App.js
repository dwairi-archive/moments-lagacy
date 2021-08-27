import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {StatusBar} from 'expo-status-bar';
import React, {useEffect} from 'react';
import {enableScreens} from 'react-native-screens';
import {Provider} from 'react-redux';
import {applyMiddleware, combineReducers, createStore} from 'redux';
import RootStack from './navigation/RootStack';
import PostReducer from './store/reducers/PostReducer';
import ReduxThunk from 'redux-thunk';
import UserReducer from "./store/reducers/UserReducer";
import AuthReducer from "./store/reducers/AuthReducer";
import * as firebase from "firebase";
import {LogBox, Platform} from "react-native";
import * as ImagePicker from "expo-image-picker";

enableScreens();

const firebaseConfig = {
    apiKey: "AIzaSyAgrrLf8ydJ0jk2IT5ejy-9ylhjhE8iPBQ",
    authDomain: "moments-87171.firebaseapp.com",
    projectId: "moments-87171",
    storageBucket: "moments-87171.appspot.com",
    messagingSenderId: "649722147056",
    appId: "1:649722147056:web:ba006ff4fd336ca32c1235",
    measurementId: "G-2460LE2Z0K"
};
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
LogBox.ignoreLogs([`Setting a timer for a long period`]);


export default function App() {

    const rootReducer = combineReducers({
        posts: PostReducer,
        user: UserReducer,
        auth: AuthReducer
    });

    useEffect(() => {
        (async () => {
            if (Platform.OS !== 'web') {
                const {status} = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (status !== 'granted') {
                    alert('Sorry, we need camera roll permissions to make this work!');
                }
            }
        })();
    }, []);

    const store = createStore(rootReducer, applyMiddleware(ReduxThunk));

    return (
        <Provider store={store}>
            <NavigationContainer theme={DefaultTheme}>
                <StatusBar style='auto'/>
                <RootStack/>
            </NavigationContainer>
        </Provider>
    );
}

