import React from 'react';
import {StyleSheet, View} from "react-native";
import {useTheme} from "@react-navigation/native";
import UserInfo from "./UserInfo";


const UserInformationSection = props => {

    const {workList, educationList, city, country} = props;

    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <UserInfo
                values={workList}
                iconName='suitcase'
                prefix='Worked at'
            />
            <UserInfo
                values={educationList}
                iconName='graduation-cap'
                prefix='Studied at'
            />
            <UserInfo
                values={[city]}
                iconName='home'
                prefix='Lives in'
            />
            <UserInfo
                values={[country]}
                iconName='location-pin'
                prefix='From'
            />
        </View>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        borderTopWidth: 1,
        borderColor: colors.border,
        marginTop: 10,
        width: '93%',
        alignSelf: 'center'
    }
});

export default UserInformationSection;