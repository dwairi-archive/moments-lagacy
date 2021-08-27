import { useTheme } from '@react-navigation/native';
import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import AppText from './AppText';


const AppButton = props => {

    const { title, onPress, style, textStyle, titleSize, disabled } = props;
    const { colors } = useTheme();
    const styles = getStyles(colors, titleSize);

    return (
        <TouchableOpacity style={{ ...styles.container, ...style }} onPress={onPress} disabled={disabled}>
            <AppText c style={{...styles.title, ...textStyle}}>{title}</AppText>
        </TouchableOpacity>
    );
};

const getStyles = (colors, titleSize) => StyleSheet.create({
    container: {
        height: 40,
        backgroundColor: colors.primary,
        borderRadius: 5,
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