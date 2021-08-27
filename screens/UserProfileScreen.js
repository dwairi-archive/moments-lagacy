import React from 'react';
import {ScrollView, StyleSheet} from "react-native";
import CoverPhoto from "../components/UserProfileScreen/CoverPhoto";
import ProfilePicture from "../components/UserProfileScreen/ProfilePicture";
import UserName from "../components/UserProfileScreen/UserName";
import UserBio from "../components/UserProfileScreen/UserBio";
import Friends from "../components/UserProfileScreen/Friends";
import AppButton from "../components/shared/AppButton";
import {useSelector} from "react-redux";
import UserInformationSection from "../components/UserProfileScreen/UserInformationSection";
import {useTheme} from "@react-navigation/native";

const UserProfileScreen = ({navigation, route}) => {

    const user = useSelector(state => state.user.user);

    const {firstName, lastName} = user;
    const {
        currentProfilePicture,
        currentCoverPicture,
        bio,
        works,
        educations,
        livesIn,
        country,
        profilePictures,
        coverPictures
    } = user.appUserDetails;

    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <ScrollView>
            <CoverPhoto source={currentCoverPicture} pictures={coverPictures}/>
            <ProfilePicture src={currentProfilePicture} pictures={profilePictures}/>
            <UserName username={`${firstName} ${lastName}`}/>
            <UserBio bio={bio}/>
            <UserInformationSection
                workList={works}
                educationList={educations}
                city={livesIn}
                country={country}
            />
            <AppButton
                title='Edit Public Details'
                style={styles.editDetailsButton}
                onPress={() => navigation.navigate("UserDetailsScreen")}
            />
            <Friends/>
        </ScrollView>
    );
};

const getStyles = colors => StyleSheet.create({
    editDetailsButton: {
        width: '93%',
        alignSelf: 'center',
        backgroundColor: 'rgba(45,136,255, 0.7)',
        marginVertical: 15
    }
});

export default UserProfileScreen;