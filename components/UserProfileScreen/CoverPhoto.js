import React, {useState} from 'react';
import {Image, StyleSheet, TouchableOpacity} from "react-native";
import PicturesOptionsModal from "./PicturesOptionsModal";
import {useDispatch} from "react-redux";
import {useTheme} from "@react-navigation/native";
import {pickImage} from "../../store/actions/appActions/openImagePicker";
import {WaveIndicator} from "react-native-indicators";
import {updateCoverPicture} from "../../store/actions/userActions/updateCoverPicture";


const CoverPhoto = props => {

    const {source, pictures} = props;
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
            await dispatch(updateCoverPicture(imageUri));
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
                <Image source={{uri: source}} style={styles.container}/>
            </TouchableOpacity>
            <PicturesOptionsModal
                isOptionsModalVisible={isOptionsModalVisible}
                setOptionsModalVisible={setIsOptionsModalVisible}
                isImageViewerVisible={isImageViewerVisible}
                setIsImageViewerVisible={setIsImageViewerVisible}
                images={images}
                option1='View Cover Picture'
                option2='Upload New Cover Picture'
                iconOption1='eye-outline'
                iconOption2='ios-images-outline'
                pickImageHandler={pickImageHandler}
            />
        </>
    );
};

const getStyles= colors => StyleSheet.create({
    container: {
        height: 200,
        width: '93%',
        alignSelf: 'center',
        borderRadius: 10,
        marginTop: 10
    }
});

export default CoverPhoto;