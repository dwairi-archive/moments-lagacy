import React from "react";
import {StyleSheet, TouchableOpacity} from "react-native";
import {Entypo} from "@expo/vector-icons";
import AppText from "../shared/AppText";
import {useTheme} from "@react-navigation/native";

const NewDetailButton = props => {

    const {title, iconName, onPress} = props;

    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <TouchableOpacity style={styles.btn} onPress={onPress}>
            <Entypo name={iconName} style={styles.btnIcon} size={22} color="#999"/>
            <AppText style={styles.title}>{title}</AppText>
        </TouchableOpacity>
    );
};

const getStyles = colors => StyleSheet.create({
    btn: {
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    btnIcon: {
        marginRight: 10
    },
    title: {
        color: colors.primary,
        fontSize: 16
    }
});

export default NewDetailButton;