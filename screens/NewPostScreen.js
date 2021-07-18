import React, { useLayoutEffect } from 'react';
import { StyleSheet, TextInput} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { HeaderButtons, Item } from 'react-navigation-header-buttons';
import CustomHeaderButton from '../components/shared/CustomHeaderButton';

const NewPostScreen = ({ navigation, route }) => {

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <HeaderButtons HeaderButtonComponent={CustomHeaderButton}>
                    <Item title='Post' />
                </HeaderButtons>
            )
        });
    }, [navigation, route]);

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <TextInput
                style={styles.input}
                placeholder="What's on your mind?"
                multiline={true}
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