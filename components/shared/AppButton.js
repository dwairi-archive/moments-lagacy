import { useTheme } from '@react-navigation/native';
import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import AppText from './AppText';


const AppButton = props => {

    const { title, onPress, style, titleSize, disabled } = props;
    const { colors } = useTheme();
    const styles = getStyles(colors, titleSize);

    return (
        <TouchableOpacity style={{ ...styles.container, ...style }} onPress={onPress} disabled={disabled}>
            <AppText c b style={styles.title}>{title}</AppText>
        </TouchableOpacity>
    );
};

const getStyles = (colors, titleSize) => StyleSheet.create({
    container: {
        height: 40,
        backgroundColor: colors.primary,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 }

    },
    title: {
        fontSize: titleSize ? titleSize : undefined,
        color: '#fff'
    }
});

export default AppButton;