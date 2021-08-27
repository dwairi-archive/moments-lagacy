import React, {useState} from "react";
import {StyleSheet, View} from "react-native";
import AppText from "../shared/AppText";
import DetailsRow from "./DetailsRow";
import NewDetailButton from "./NewDetailButton";
import NewDetailModal from "./NewDetailModal";

const SingleValueDetailSection = props => {

    const {
        value,
        title,
        prefix,
        iconName,
        btnTitle,
        editValueModalTitle,
        newValueModalTitle,
        addNewValueHandler,
        editValueHandler,
        deleteValueHandler
    } = props;

    const [isModalVisible, setIsModalVisible] = useState(false);

    return (
        <>
            <NewDetailModal
                isVisible={isModalVisible}
                setIsVisible={setIsModalVisible}
                title={newValueModalTitle}
                onSave={(value) => addNewValueHandler(value)}
                value={value}
                placeholder={prefix}
            />
            <View style={styles.container}>
                <AppText b style={styles.title}>{title}</AppText>
                {value && <DetailsRow
                    value={value}
                    iconName={iconName}
                    prefix={prefix}
                    editValueHandler={editValueHandler}
                    deleteValueHandler={deleteValueHandler}
                    modalTitle={editValueModalTitle}
                />}
                {!value &&
                <NewDetailButton title={btnTitle} iconName={iconName} onPress={() => setIsModalVisible(true)}/>}
            </View>
        </>

    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        borderBottomWidth: 1,
        borderColor: '#ccc'
    },
    title: {
        fontSize: 20
    }
});

export default SingleValueDetailSection;