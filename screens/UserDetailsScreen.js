import React from "react";
import {ScrollView} from "react-native";
import EditableUserDetails from "../components/UserDetailsScreen/EditableUserDetails";


const UserDetailsScreen = ({navigation, route}) => {

    return (
        <ScrollView keyboardDismissMode='on-drag'>
            <EditableUserDetails/>
        </ScrollView>
    );
};

export default UserDetailsScreen;