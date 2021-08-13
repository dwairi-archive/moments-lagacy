import React from "react";
import {Image, StyleSheet, View} from "react-native";
import {useTheme} from "@react-navigation/native";
import AppText from "../shared/AppText";


const FriendCard = props => {

    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                <Image source={require('../../assets/person.jpeg')} style={styles.image}/>
            </View>
            <View style={styles.nameBar}>
                <AppText c>Laura Kane</AppText>
            </View>
        </View>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        backgroundColor: colors.card,
        width: '30%',
        margin: 5,
        borderRadius: 5,
        overflow: 'hidden',
        justifyContent: 'space-between',
        shadowOpacity: 0.2,
        shadowOffset: {width: 0, height: 1}
    },
    imageContainer: {
        height: 120
    },
    image: {
        width: "100%",
        height: '100%'
    },
    nameBar: {
        flex: 1,
        padding: 5
    }
});

export default FriendCard;