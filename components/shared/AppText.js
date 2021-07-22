import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTheme } from "@react-navigation/native";

const AppText = props => {

    const { children, style, outerViewStyle, b, c, h1, h2, h3 } = props;
    const { colors } = useTheme();
    const styles = getStyles(colors.text, b, c, h1, h2, h3);
    console.log(colors)
    return (
        <View style={outerViewStyle}>
            <Text style={{ ...styles.text, ...style }}>{children}</Text>
        </View>
    );

};

const getStyles = (color, b, c, h1, h2, h3) => StyleSheet.create({
    text: {
        color: color,
        fontSize: h1 ? 20 : h2 ? 18 : h3 ? 16 : 14,
        fontWeight: b ? 'bold' : 'normal',
        textAlign: c ? 'center' : 'auto'
    }
});

export default AppText;