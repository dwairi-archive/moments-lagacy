import React from "react";
import {StyleSheet, TouchableOpacity, View} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import AppText from "../shared/AppText";
import {useTheme} from "@react-navigation/native";
import Modal from "react-native-modal";
import ImageViewer from "react-native-image-zoom-viewer";
import {UIActivityIndicator} from "react-native-indicators";


const PicturesOptionsModal = props => {

    const {
        isOptionsModalVisible,
        setOptionsModalVisible,
        isImageViewerVisible,
        setIsImageViewerVisible,
        images,
        option1,
        option2,
        pickImageHandler,
        iconOption1,
        iconOption2
    } = props;

    const {colors} = useTheme();
    const styles = getStyles(colors);

    const cancelHandler = () => setOptionsModalVisible(false);

    return (
        <Modal
            isVisible={isOptionsModalVisible}
            hardwareAccelerated={true}
            useNativeDriver={true}
            useNativeDriverForBackdrop={true}
            hasBackdrop={true}
            onBackButtonPress={cancelHandler}
            onBackdropPress={cancelHandler}
            onSwipeComplete={cancelHandler}
            style={styles.modal}
        >
            <View style={styles.container}>
                <View style={styles.bar}/>
                {images.length !== 0 && <TouchableOpacity style={styles.option} onPress={() => setIsImageViewerVisible(true)}>
                    <View style={styles.iconContainer}>
                        <Ionicons name={iconOption1} size={22}/>
                    </View>
                    <AppText h2 b>{option1}</AppText>
                </TouchableOpacity>}
                <TouchableOpacity style={styles.option} onPress={pickImageHandler}>
                    <View style={styles.iconContainer}>
                        <Ionicons name={iconOption2} size={22}/>
                    </View>
                    <AppText h2 b>{option2}</AppText>
                </TouchableOpacity>
            </View>
            <Modal
                isVisible={isImageViewerVisible}
                style={{margin: 0}}
                onBackButtonPress={() => setIsImageViewerVisible(false)}
            >
                <ImageViewer
                    imageUrls={images}
                    onSwipeDown={() => setIsImageViewerVisible(false)}
                    enableSwipeDown
                    loadingRender={() => <UIActivityIndicator color={colors.primary}/>}
                    useNativeDriver
                    swipeDownThreshold={70}
                    enablePreload
                />
            </Modal>
        </Modal>
    );
};

const getStyles = colors => StyleSheet.create({
    modal: {
        justifyContent: 'flex-end',
        margin: 0
    },
    container: {
        backgroundColor: colors.card,
        padding: 10,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15
    },
    option: {
        flexDirection: 'row',
        padding: 10,
        alignItems: 'center',
        marginVertical: 5
    },
    iconContainer: {
        backgroundColor: '#ccc',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 7,
        borderRadius: 50,
        marginRight: 10
    },
    bar: {
        height: 5,
        borderRadius: 5,
        width: 50,
        backgroundColor: colors.border,
        alignSelf: 'center',
        marginBottom: 10
    }
});

export default PicturesOptionsModal;