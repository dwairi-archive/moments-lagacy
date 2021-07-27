import React from 'react';
import { TouchableOpacity } from 'react-native';
import AppText from './AppText';


const TextButton = props => {

    const { title, c, b, onPress } = props;
    return (
        <TouchableOpacity onPress={onPress}>
            <AppText c={c} b={b}>{title}</AppText>
        </TouchableOpacity>
    );
};

export default TextButton;