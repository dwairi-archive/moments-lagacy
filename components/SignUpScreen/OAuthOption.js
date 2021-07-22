import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const OAuthOption = props => {

    const { iconName, onPress } = props;
    const { colors } = useTheme();
    const styles = getStyles(colors);

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <FontAwesome name={iconName} size={27} color={colors.text} />
        </TouchableOpacity>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        height: 50,
        width: '49%',
        backgroundColor: colors.card,
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 1 },
        elevation: 4,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default OAuthOption;