import { useTheme } from '@react-navigation/native';
import React, { useLayoutEffect, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { HeaderButtons, Item } from 'react-navigation-header-buttons';
import { useDispatch } from 'react-redux';
import CustomHeaderButton from '../components/shared/CustomHeaderButton';
import { publishPost } from '../store/actions/postActions/publishPost';


const NewPostScreen = ({ navigation, route }) => {

    const [postBody, setPostBody] = useState('');
    const dispatch = useDispatch();
    const { colors } = useTheme();
    const styles = getStyles(colors);
    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <HeaderButtons HeaderButtonComponent={CustomHeaderButton}>
                    <Item
                        title='Post'
                        disabled={postBody.trim().length === 0}
                        onPress={() => {
                            dispatch(publishPost(postBody));
                            navigation.goBack()
                        }}
                    />
                </HeaderButtons>
            )
        });
    }, [postBody]);

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <TextInput
                style={styles.input}
                placeholder="What's on your mind?"
                placeholderTextColor={colors.border}
                multiline={true}
                onChangeText={setPostBody}
                value={postBody}
            />
        </ScrollView>
    );

};

const getStyles = colors => StyleSheet.create({
    input: {
        flex: 1,
        color: colors.text,
        width: '95%',
        marginTop: 10,
        alignSelf: 'center',
        textAlignVertical: 'top',
        fontSize: 18
    }
});

export default NewPostScreen;