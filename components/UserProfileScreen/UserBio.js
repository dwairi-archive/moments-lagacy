import React from "react";
import AppText from "../shared/AppText";
import {StyleSheet} from "react-native";


const UserBio = props => {
    const {bio} = props;
    return (
        <AppText c style={styles.text}>{bio}</AppText>
    );
};

const styles = StyleSheet.create({
    text: {
        fontSize: 16
    }
});

export default UserBio;