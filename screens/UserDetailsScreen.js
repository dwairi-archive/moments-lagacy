import React from "react";
import { StyleSheet, ScrollView} from "react-native";
import {useTheme} from "@react-navigation/native";
import EditableUserBio from "../components/UserDetailsScreen/EditableUserBio";
import EditableUserDetails from "../components/UserDetailsScreen/EditableUserDetails";


function getStyles(colors) {
    return StyleSheet.create({

    });
}

const UserDetailsScreen = ({navigation, route}) => {

    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <ScrollView>
            <EditableUserBio bio='Everything should be as simple as possible'/>
            <EditableUserDetails />
        </ScrollView>
    );
};

export default UserDetailsScreen;