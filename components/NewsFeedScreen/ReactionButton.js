import { FontAwesome } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../shared/AppText';

const ReactionButton = props => {

    const { iconName, label } = props;
    const { colors } = useTheme();
    return (
        <View style={styles.reactionBtn}>
            <FontAwesome name={iconName} size={20} color={colors.text}/>
            <AppText b outerViewStyle={{ paddingHorizontal: 5 }}>{label}</AppText>
        </View>
    );
};

const styles = StyleSheet.create({
    reactionBtn: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default ReactionButton;