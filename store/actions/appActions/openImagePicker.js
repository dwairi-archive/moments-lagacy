import * as ImagePicker from "expo-image-picker";


export const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 3],
        //maxWidth: 500,
        //maxHeight: 500,
        quality: 1,
    });
    console.log(result)
    if (result.cancelled) {
        return null;
    }
    return result.uri;
};