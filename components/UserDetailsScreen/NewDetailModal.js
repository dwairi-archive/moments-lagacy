import React, {useState} from "react";
import Modal from 'react-native-modal';
import {useTheme} from "@react-navigation/native";
import {StyleSheet, TextInput, TouchableOpacity, View} from "react-native";
import AppText from "../shared/AppText";
import AppButton from "../shared/AppButton";

const NewDetailModal = props => {

    const {colors} = useTheme();
    const styles = getStyles(colors);
    const {isVisible, setIsVisible, onSave, prefix, title, value} = props;
    const [text, setText] = useState(value);

    return (
        <Modal
            isVisible={isVisible}
            onBackButtonPress={() => setIsVisible(false)}
            hasBackdrop={true}
            useNativeDriverForBackdrop={true}
            useNativeDriver={true}
            style={{margin: 30}}
            avoidKeyboard={true}
            hideModalContentWhileAnimating={true}
        >
            <View style={styles.container}>
                <AppText b c style={{fontSize: 18, marginBottom: 20}}>{title}</AppText>
                <TextInput
                    //defaultValue={value}
                    value={text}
                    onChangeText={setText}
                    placeholder={prefix}
                    style={styles.input}
                    multiline={true}
                />
                <View style={{flexDirection: 'row'}}>
                    <TouchableOpacity style={styles.btnOutlined} onPress={() => setIsVisible(false)}>
                        <AppText b style={{color: "#888"}}>Cancel</AppText>
                    </TouchableOpacity>
                    <AppButton
                        title='Save'
                        style={styles.btn}
                        onPress={() => onSave(text)}
                    />
                </View>
            </View>
        </Modal>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        height: '60%',
        justifyContent: 'space-between',
        backgroundColor: colors.background,
        borderRadius: 10,
        padding: 20
    },
    input: {
        //width: '100%',
        flex: 1,
        //borderBottomWidth: 1,
        fontSize: 16
    },
    btn: {
        flex: 1,
        height: 35
    },
    btnOutlined: {
        flex: 1,
        // alignItems: 'center',
        justifyContent: 'center'
    }
});

export default NewDetailModal;