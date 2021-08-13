import React from "react";
import {StyleSheet, View} from "react-native";
import AppText from "../shared/AppText";
import {Entypo} from "@expo/vector-icons";


const UserInfo = props => {
    const {children, info} = props;
    return (
        <View style={{padding: 5, flexDirection: 'row', alignItems: 'center', marginVertical: 5}}>
            {children}
            <AppText style={styles.text}>{info}</AppText>
        </View>
    );
};

const styles = StyleSheet.create({
    text: {
        fontSize: 16
    }
});

export default UserInfo;