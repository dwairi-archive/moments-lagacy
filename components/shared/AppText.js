import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const AppText = props => {
    const { children, style, outerViewStyle } = props;

    return (
        <View style={outerViewStyle}>
            <Text style={{...styles.text, ...style}}>{children}</Text>
        </View>
    );

};

const styles = StyleSheet.create({
    text: {

    }
});

export default AppText;