import React from "react";
import {StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View} from "react-native";
import {FontAwesome} from "@expo/vector-icons";
import AppText from "../shared/AppText";
import Modal from "react-native-modal";
import {useTheme} from "@react-navigation/native";


const PicturesOptionsModal = props => {

    const {isModalVisible, toggleModal, option1, option2, onPressOption1, onPressOption2} = props;
    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <Modal
            isVisible={isModalVisible}
            style={{margin: 0}}
            onBackButtonPress={toggleModal}
            useNativeDriver={true}
        >
            <View style={styles.mainModalView}>
                <TouchableWithoutFeedback onPress={toggleModal}>
                    <View style={styles.backdropView} />
                </TouchableWithoutFeedback>
                <View style={styles.modalCard}>
                    <View style={styles.cardTopBar}/>
                    <View style={styles.optionsContainer}>
                        <TouchableOpacity style={styles.option} onPress={onPressOption1}>
                            <FontAwesome name="user-circle-o" size={24} color="black" style={{marginRight: 10}}/>
                            <AppText b style={{fontSize: 16}}>{option1}</AppText>
                        </TouchableOpacity>
                        <View style={{width: '90%', alignSelf: 'center', height: 1, backgroundColor: '#ccc'}}/>
                        <TouchableOpacity style={styles.option} onPress={onPressOption2}>
                            <FontAwesome name="picture-o" size={24} color="black" style={{marginRight: 10}}/>
                            <AppText b style={{fontSize: 16}}>{option2}</AppText>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const getStyles = colors => StyleSheet.create({
    mainModalView: {
        flex: 1,
        justifyContent: 'flex-end'
    },
    backdropView: {
        flex: 1
    },
    modalCard: {
        backgroundColor: colors.card,
        height: 240,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
    },
    cardTopBar: {
        width: 50,
        height: 5,
        backgroundColor: '#ccc',
        alignSelf: 'center',
        borderRadius: 5
    },
    optionsContainer: {
        flex: 1,
        justifyContent: 'space-evenly'
    },
    option: {
        flexDirection: 'row',
        flex: 1,
        //backgroundColor: 'red',
        marginVertical: 10,
        alignItems: 'center'
    }
});

export default PicturesOptionsModal;