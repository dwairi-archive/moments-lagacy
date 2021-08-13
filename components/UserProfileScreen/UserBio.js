import React from "react";
import AppText from "../shared/AppText";
import {StyleSheet} from "react-native";


const UserBio = props => {
    const {bio} = props;
    return (
        <AppText c style={styles.text} outerViewStyle={{borderBottomWidth: 1, borderColor: '#ccc', padding: 5}}>{bio}</AppText>
    );
};

const styles = StyleSheet.create({
    text: {
        fontSize: 16
    }
});

export default UserBio;