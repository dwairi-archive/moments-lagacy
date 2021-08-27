import React from "react";
import {StyleSheet, View} from "react-native";
import AppText from "../shared/AppText";
import FriendCard from "./FriendCard";

const Friends = props => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <AppText b style={styles.headerText}>Friends</AppText>
                <AppText>445 friends</AppText>
            </View>
            <View style={styles.friends}>
                <FriendCard/>
                <FriendCard/>
                <FriendCard/>
                <FriendCard/>
                <FriendCard/>
                <FriendCard/>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 10,
        //borderTopWidth: 1,
        borderColor: '#ccc'
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: 10
    },
    headerText: {
        fontSize: 20
    },
    friends: {
        flexDirection: 'row',
        //justifyContent: 'space-evenly',
        flexWrap: 'wrap'
    }
});

export default Friends;