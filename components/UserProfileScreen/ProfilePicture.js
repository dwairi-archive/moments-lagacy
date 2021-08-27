import React, {useState} from 'react';
import {Image, StyleSheet, TouchableOpacity} from "react-native";
import {useTheme} from "@react-navigation/native";
import PicturesOptionsModal from "./PicturesOptionsModal";
import {pickImage} from "../../store/actions/appActions/openImagePicker";
import {useDispatch} from "react-redux";
import {updateProfilePicture} from "../../store/actions/userActions/updateProfilePicture";

import {WaveIndicator} from 'react-native-indicators';


const ProfilePicture = props => {

    const {src, pictures} = props;
    const images = pictures.map((pic) => ({url: pic}));

    const dispatch = useDispatch();

    const {colors} = useTheme();
    const styles = getStyles(colors);

    const [isOptionsModalVisible, setIsOptionsModalVisible] = useState(false);
    const [isImageViewerVisible, setIsImageViewerVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    const pickImageHandler = async () => {
        const imageUri = await pickImage();
        if (imageUri !== null) {
            setLoading(true);
            setIsOptionsModalVisible(false);
            await dispatch(updateProfilePicture(imageUri));
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <WaveIndicator color={colors.primary} style={styles.image} size={150} count={2}/>
        );
    }

    return (
        <>
            <TouchableOpacity onPress={() => setIsOptionsModalVisible(true)} activeOpacity={0.8}>
                <Image
                    source={{uri: src}} style={styles.image}
                    defaultSource={require('../../assets/default.jpg')}
                />
            </TouchableOpacity>
            <PicturesOptionsModal
                isOptionsModalVisible={isOptionsModalVisible}
                setOptionsModalVisible={setIsOptionsModalVisible}
                isImageViewerVisible={isImageViewerVisible}
                setIsImageViewerVisible={setIsImageViewerVisible}
                images={images}
                option1='View Profile Picture'
                option2='Upload New Profile Picture'
                iconOption1='eye-outline'
                iconOption2='ios-images-outline'
                pickImageHandler={pickImageHandler}
            />
        </>

    );
};

const getStyles = colors => StyleSheet.create({
    image: {
        width: 200,
        height: 200,
        alignSelf: 'center',
        bottom: 70,
        marginBottom: -60,
        borderRadius: 100,
        borderWidth: 4,
        borderColor: colors.background
    }
});

export default ProfilePicture;