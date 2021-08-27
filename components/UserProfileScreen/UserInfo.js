import React from "react";
import {StyleSheet, View} from "react-native";
import AppText from "../shared/AppText";
import {Entypo} from "@expo/vector-icons";


const UserInfo = props => {
    const {iconName, values, prefix} = props;

    return values.map((value, index) => {
        if (value === null) {
            return null;
        }
        return (
            <View key={index} style={styles.container}>
                <Entypo name={iconName} size={22} color='#aaa' style={styles.icon}/>
                <AppText h3>{prefix} {value}</AppText>
            </View>
        );
    });
};

const styles = StyleSheet.create({
    container: {
        //paddingHorizontal: 15,
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 7,
    },
    icon: {
        marginRight: 10
    }
});

export default UserInfo;