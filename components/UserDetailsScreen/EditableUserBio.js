import React, {useState} from "react";
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import {useTheme} from "@react-navigation/native";
import AppText from "../shared/AppText";
import NewDetailModal from "./NewDetailModal";


const EditableUserBio = props => {
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const {bio, onPress} = props;
    const [isModalVisible, setIsModalVisible] = useState(false);
    return (
        <>
            <NewDetailModal
                isVisible={isModalVisible}
                setIsVisible={setIsModalVisible}
                value={bio}
                title={"Change your Bio"}
                onSave={(newBio) => console.log(newBio)}
            />
            <TouchableOpacity style={styles.container} onPress={() => setIsModalVisible(true)}>
                <AppText
                    b style={styles.header}
                    outerViewStyle={styles.headerContainer}
                >
                    Bio
                </AppText>
                <AppText c>{bio}</AppText>
            </TouchableOpacity>

        </>

    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        padding: 10,
        minHeight: 100,
        backgroundColor: colors.background,
        shadowOpacity: 0.1,
        shadowOffset: {width: 0, height: 1},

    },
    header: {
        fontSize: 20
    },
    headerContainer: {
        marginBottom: 10
    }
});

export default EditableUserBio;