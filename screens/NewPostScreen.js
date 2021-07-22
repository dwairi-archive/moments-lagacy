import React, { useLayoutEffect, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { HeaderButtons, Item } from 'react-navigation-header-buttons';
import { useDispatch } from 'react-redux';
import CustomHeaderButton from '../components/shared/CustomHeaderButton';
import { publishPost } from '../store/actions/PostActions/publishPost';


const NewPostScreen = ({ navigation, route }) => {

    const [postBody, setPostBody] = useState('');
    const dispatch = useDispatch();

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <HeaderButtons HeaderButtonComponent={CustomHeaderButton}>
                    <Item
                        title='Post'
                        onPress={() => {
                            dispatch(publishPost(postBody));
                            navigation.goBack()
                        }}
                        disabled={postBody.trim().length === 0}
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
                multiline={true}
                onChangeText={setPostBody}
                value={postBody}
            />
        </ScrollView>
    );

};

const styles = StyleSheet.create({
    input: {
        flex: 1,
        width: '95%',
        marginTop: 10,
        alignSelf: 'center',
        textAlignVertical: 'top',
        fontSize: 18
    }
});

export default NewPostScreen;