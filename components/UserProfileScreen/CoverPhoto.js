import React from 'react';
import {Image} from "react-native";


const CoverPhoto = props => {
    return (
        <Image source={require('../../assets/cover.jpg')} style={{height: 200, width: '100%'}}/>
    );
};

export default CoverPhoto;