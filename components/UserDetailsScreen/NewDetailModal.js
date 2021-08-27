import React, {useState} from "react";
import Modal from 'react-native-modal';
import {useTheme} from "@react-navigation/native";
import {StyleSheet, TextInput, View} from "react-native";
import AppText from "../shared/AppText";
import AppButton from "../shared/AppButton";

const NewDetailModal = props => {

    const {isVisible, setIsVisible, onSave, placeholder, title, value} = props;


    const saveHandler = () => {
        onSave(text);
        setIsVisible(false);
        setText(null);
    };

    const cancelHandler = () => {
        setIsVisible(false);
    };


    const [text, setText] = useState(value);


    const {colors} = useTheme();
    const styles = getStyles(colors);


    return (
        <Modal
            isVisible={isVisible}
            hasBackdrop={true}
            onBackdropPress={cancelHandler}
            onBackButtonPress={cancelHandler}
            onSwipeComplete={cancelHandler}
            propagateSwipe={true}
            useNativeDriverForBackdrop={true}
            useNativeDriver={true}
            style={{margin: 30}}
            avoidKeyboard={true}
            hideModalContentWhileAnimating={true}
            hardwareAccelerated={true}
        >
            <View style={styles.container}>
                <AppText c style={styles.title}>{title}</AppText>
                <TextInput
                    value={text}
                    onChangeText={setText}
                    placeholder={placeholder}
                    style={styles.input}
                    multiline={true}
                    //maxLength={50}
                />
                <View style={styles.buttonsContainer}>
                    <AppButton
                        title='Save'
                        style={styles.saveButton}
                        onPress={saveHandler}
                    />
                    <AppButton
                        title='Cancel'
                        style={styles.cancelButton}
                        textStyle={{color: '#777'}}
                        onPress={cancelHandler}
                    />
                </View>
            </View>
        </Modal>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        justifyContent: 'space-between',
        backgroundColor: colors.background,
        borderRadius: 5,
        padding: 20
    },
    title: {
        fontSize: 18,
        marginBottom: 10
    },
    input: {
        marginVertical: 10,
        fontSize: 16,
        borderRadius: 5,
        padding: 10,
        backgroundColor: colors.card,
        shadowOpacity: 0.1,
        shadowOffset: {width: 0, height: 1},
        elevation: 1
    },
    buttonsContainer: {
        justifyContent: 'flex-end'
    },
    saveButton: {
        height: 35,
        marginBottom: 8
    },
    cancelButton: {
        height: 35,
        marginBottom: 8,
        backgroundColor: colors.border
    }
});

export default NewDetailModal;