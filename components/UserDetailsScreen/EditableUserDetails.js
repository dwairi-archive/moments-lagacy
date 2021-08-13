import React from "react";
import {TouchableOpacity, StyleSheet, View} from "react-native";
import {useTheme} from "@react-navigation/native";
import UserDetail from "./UserDetail";


const EditableUserDetails = props => {

    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <UserDetail
                type='work'
                values={['CERN', 'Facebook']}
            />
            <UserDetail
                type='study'
                values={['Aylona', 'Jordan University of Science and Technology']}
            />
            <UserDetail
                type='livesIn'
                values={['Irbid']}
            />
            <UserDetail
                type='from'
                values={['Jordan']}
            />
        </View>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {

    }
});

export default EditableUserDetails;