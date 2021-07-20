import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const AppText = props => {

    const { children, style, outerViewStyle, b, h1, h2, h3 } = props;
    const styles = getStyles(b, h1, h2, h3);

    return (
        <View style={outerViewStyle}>
            <Text style={{ ...styles.text, ...style }}>{children}</Text>
        </View>
    );

};

const getStyles = (b, h1, h2, h3) => StyleSheet.create({
    text: {
        fontSize: h1 ? 20 : h2 ? 18 : h3 ? 16 : 14,
        fontWeight: b ? 'bold' : 'normal'
    }
});

export default AppText;