import React, {useState} from "react";
import {StyleSheet, TouchableOpacity, View} from "react-native";
import {Entypo, MaterialIcons} from "@expo/vector-icons";
import AppText from "../shared/AppText";
import EditOrDeleteDetailModal from "./EditOrDeleteDetailModal";
import {DotIndicator} from "react-native-indicators";
import {useTheme} from "@react-navigation/native";

const DetailsRow = props => {

    const {value, prefix, iconName, modalTitle, editValueHandler, deleteValueHandler} = props;

    const editHandler = async newValue => {
        setIsLoading(true)
        await editValueHandler(value, newValue)
        setIsEditModalVisible(false);
        setIsChoiceModalVisible(false);
        setIsLoading(false);
    };

    const deleteHandler = async deletedValue => {
        setIsLoading(true);
        await deleteValueHandler(deletedValue);
        setIsChoiceModalVisible(false);
        setIsLoading(false);
    };

    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [isChoiceModalVisible, setIsChoiceModalVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    const {colors} = useTheme();

    if (isLoading) {
        return <DotIndicator color={colors.primary} size={5} count={10}/>
    }

    return (
        <>
            <EditOrDeleteDetailModal
                isEditModalVisible={isEditModalVisible}
                setIsEditModalVisible={setIsEditModalVisible}
                isChoiceModalVisible={isChoiceModalVisible}
                setIsChoiceModalVisible={setIsChoiceModalVisible}
                editHandler={editHandler}
                deleteHandler={deleteHandler}
                modalTitle={modalTitle}
                value={value}
            />
            <TouchableOpacity style={styles.container} onPress={() => setIsChoiceModalVisible(true)}>
                <Entypo name={iconName} size={22} color='#999' style={styles.leftIcon}/>
                <View style={styles.rowLeft}>
                    <AppText c style={styles.value}>{`${prefix} ${value}`}</AppText>
                </View>
                <View style={styles.rowRight}>
                    <MaterialIcons name='edit' size={22} color='#999' style={styles.rightIcon}/>
                </View>
            </TouchableOpacity>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 10,
        alignItems: 'center',
    },
    rowLeft: {
        flex: 1,
        flexShrink: 1,
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowRight: {
        alignItems: 'flex-end',
    },
    leftIcon: {
        marginRight: 10
    },
    rightIcon: {
        marginLeft: 10
    },
    value: {
        fontSize: 16
    }
});

export default DetailsRow;