import React from 'react';
import Modal from "react-native-modal";
import {Alert, StyleSheet, TouchableOpacity, View} from "react-native";
import {Entypo, Ionicons} from "@expo/vector-icons";
import AppText from "../shared/AppText";
import NewDetailModal from "./NewDetailModal";
import {useTheme} from "@react-navigation/native";


const EditOrDeleteDetailModal = props => {

    const {
        isChoiceModalVisible,
        setIsChoiceModalVisible,
        isEditModalVisible,
        setIsEditModalVisible,
        editHandler,
        deleteHandler,
        modalTitle,
        value
    } = props;

    const cancelHandler = () => {
        setIsChoiceModalVisible(false);
    };

    const onDelete = () => {
        Alert.alert(
            "Are you sure?",
            `Delete \"${value}\" from your public details?`,
            [
                {text: 'Delete', style: 'destructive', onPress: () => deleteHandler(value)},
                {text: 'Cancel', style: 'default'}
            ]
        );
    };

    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <Modal
            isVisible={isChoiceModalVisible}
            style={styles.modal}
            hasBackdrop={true}
            hardwareAccelerated={true}
            useNativeDriverForBackdrop={true}
            useNativeDriver={true}
            onBackdropPress={cancelHandler}
            onSwipeComplete={cancelHandler}
            onBackButtonPress={cancelHandler}
        >
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <View style={styles.bar}/>
                    <View style={styles.optionsLabel}>
                        <AppText c b h2>Options</AppText>
                        <Ionicons name='ios-close' size={26} onPress={cancelHandler}/>
                    </View>
                </View>
                <TouchableOpacity style={styles.editOption} onPress={() => setIsEditModalVisible(true)}>
                    <Entypo name='edit' color='#999' size={22} style={styles.icon}/>
                    <AppText h1>Edit</AppText>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteOption} onPress={onDelete}>
                    <Entypo name='trash' color={colors.notification} size={22} style={styles.icon}/>
                    <AppText h1 style={{color: colors.notification}}>Delete</AppText>
                </TouchableOpacity>
            </View>
            <NewDetailModal
                isVisible={isEditModalVisible}
                setIsVisible={setIsEditModalVisible}
                onSave={editHandler}
                value={value}
                title={modalTitle}
            />
        </Modal>
    );
};

const getStyles = colors => StyleSheet.create({
    modal: {
        margin: 0,
        justifyContent: 'flex-end'
    },
    container: {
        backgroundColor: colors.card,
        padding: 10,
        justifyContent: 'center',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20
    },
    headerContainer: {
        borderBottomWidth: 1,
        padding: 10,
        marginBottom: 20,
        borderColor: colors.border
    },
    optionsLabel: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    editOption: {
        height: 35,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        paddingHorizontal: 10,
        //backgroundColor: 'rgba(45,136,255, 0.3)',
        backgroundColor: colors.border,
        borderRadius: 5
    },
    deleteOption: {
        height: 35,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        paddingHorizontal: 10,
        borderRadius: 5
    },
    bar: {
        height: 5,
        backgroundColor: colors.border,
        width: 50,
        alignSelf: 'center',
        borderRadius: 5,
    },
    icon: {
        marginRight: 10
    }
});

export default EditOrDeleteDetailModal;