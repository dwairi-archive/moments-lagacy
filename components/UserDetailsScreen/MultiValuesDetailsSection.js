import React, {useState} from 'react';
import {StyleSheet, View} from "react-native";
import NewDetailModal from "./NewDetailModal";
import AppText from "../shared/AppText";
import DetailsRow from "./DetailsRow";
import NewDetailButton from "./NewDetailButton";
import {DotIndicator} from "react-native-indicators";
import {useTheme} from "@react-navigation/native";


const MultiValuesDetailsSection = props => {

    const {
        title,
        values,
        iconName,
        prefix,
        btnTitle,
        addNewValueHandler,
        editValueHandler,
        newValueModalTitle,
        editValueModalTitle,
        deleteValueHandler
    } = props;

    const saveNewValueHandler = async value => {
        setIsLoading(true);
        setIsModalVisible(false);
        await addNewValueHandler(value);
        setIsLoading(false);
    };

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {colors} = useTheme();
    const styles = getStyles(colors);


    const renderedValues = values.map((value, index) => (
        <DetailsRow
            key={index}
            value={value}
            editValueHandler={editValueHandler}
            deleteValueHandler={deleteValueHandler}
            iconName={iconName}
            prefix={prefix}
            modalTitle={editValueModalTitle}
        />
    ));

    const loading = isLoading && <DotIndicator color={colors.primary} size={5} count={5}/>;

    return (
        <>
            <NewDetailModal
                isVisible={isModalVisible}
                setIsVisible={setIsModalVisible}
                onSave={saveNewValueHandler}
                title={newValueModalTitle}
                placeholder={prefix}
            />
            <View style={styles.container}>
                <AppText b style={styles.title}>{title}</AppText>
                {renderedValues}
                {loading}
                <NewDetailButton
                    title={btnTitle}
                    iconName={iconName}
                    onPress={() => setIsModalVisible(true)}
                />
            </View>
        </>
    );
};


const getStyles = colors => StyleSheet.create({
    container: {
        padding: 10,
        borderBottomWidth: 1,
        borderColor: colors.border
    },
    title: {
        fontSize: 20
    }
});

export default MultiValuesDetailsSection;