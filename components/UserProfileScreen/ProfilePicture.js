import React, {useEffect, useState} from 'react';
import {Image, LogBox, Platform, StyleSheet, TouchableOpacity, View} from "react-native";
import {useTheme} from "@react-navigation/native";
import * as ImagePicker from 'expo-image-picker';
import * as firebase from "firebase";
import PicturesOptionsModal from "./PicturesOptionsModal";
import {pickImage} from "../../store/actions/appActions/openImagePicker";
import ImageView from "react-native-image-viewing";
import {useDispatch} from "react-redux";
import {updateProfilePicture} from "../../store/actions/userActions/updateProfilePicture";
import { Modal } from 'react-native';
import ImageViewer from 'react-native-image-zoom-viewer';

import {WaveIndicator} from 'react-native-indicators';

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

const ProfilePicture = props => {

    const {colors} = useTheme();
    const styles = getStyles(colors);
    const dispatch = useDispatch();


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


    const [isModalVisible, setModalVisible] = useState(false);
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };


    const [visible, setIsVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    const pickImageHandler = async () => {
        const imageUri = await pickImage();
        console.log(imageUri);
        if (imageUri !== null) {
            setLoading(true);
            setModalVisible(false);
            await dispatch(updateProfilePicture(imageUri));
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <WaveIndicator color={colors.primary} style={styles.image} size={150} count={2}/>
        );
    }

    const images = [
        {
            url: props.src,
        }
    ];

    return (
        <View>
            <Modal visible={visible} transparent={true}>
                <ImageViewer imageUrls={images}/>
            </Modal>
            <TouchableOpacity onPress={toggleModal} activeOpacity={0.8}>
                <Image source={{uri: props.src}} style={styles.image} defaultSource={require('../../assets/default.jpg')}/>
            </TouchableOpacity>
            <PicturesOptionsModal
                isModalVisible={isModalVisible}
                toggleModal={toggleModal}
                option1='View Profile Picture'
                option2='Upload new profile picture'
                onPressOption1={() => setIsVisible(true)}
                onPressOption2={pickImageHandler}
            />
        </View>

    );
};

const getStyles = colors => StyleSheet.create({
    image: {
        width: 200,
        height: 200,
        alignSelf: 'center',
        bottom: 70,
        marginBottom: -70,
        borderRadius: 100,
        borderWidth: 4,
        borderColor: colors.background
    }
});

export default ProfilePicture;