import React from "react";
import AppText from "../shared/AppText";
import {StyleSheet} from "react-native";

const UserName = props => {
    const {username} = props;
    return (
        <AppText b c style={styles.text}>{username}</AppText>
    );
};

const styles = StyleSheet.create({
    text: {
        fontSize: 26
    }
});

export default UserName;