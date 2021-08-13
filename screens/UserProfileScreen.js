import React, {useEffect, useState} from 'react';
import {ScrollView} from "react-native";
import CoverPhoto from "../components/UserProfileScreen/CoverPhoto";
import ProfilePicture from "../components/UserProfileScreen/ProfilePicture";
import UserName from "../components/UserProfileScreen/UserName";
import UserBio from "../components/UserProfileScreen/UserBio";
import UserInfo from "../components/UserProfileScreen/UserInfo";
import {Entypo} from "@expo/vector-icons";
import Friends from "../components/UserProfileScreen/Friends";
import {useDispatch, useSelector} from "react-redux";
import {loadUserInfo} from "../store/actions/userActions/loadUserInfo";
import {WaveIndicator} from 'react-native-indicators';
import {useTheme} from "@react-navigation/native";
import AppButton from "../components/shared/AppButton";

const UserProfileScreen = ({navigation, route}) => {

    const dispatch = useDispatch();



    const userEmail = useSelector(state => state.auth.email);


    useEffect(() => {
        dispatch(loadUserInfo(userEmail));
        setLoading(false);
    }, [userEmail]);



    const firstName = useSelector(state => state.user.user?.firstName);
    const lastName = useSelector(state => state.user.user?.lastName);
    const studiedAt = useSelector(state => state.user.user?.userDetails?.studiedAt);
    const worksAt = useSelector(state => state.user.user?.userDetails?.worksAt);
    const livesIn = useSelector(state => state.user.user?.userDetails?.livesIn);
    const countryFrom = useSelector(state => state.user.user?.userDetails?.countryFrom);
    const bio = useSelector(state => state.user.user?.userDetails?.bio);
    const joined = useSelector(state => state.user.user?.userDetails?.joinedIn);
    const profilePicLink = useSelector(state => state.user.user?.userDetails?.currentProfilePicture);
    //const coverPhotoLink = useSelector(state => state.user.user?.userDetails?.coverPictures[0]);

    console.log(profilePicLink)

    const [loading, setLoading] = useState(true);
    const {colors} = useTheme();

    if (loading) {
        return (
            <WaveIndicator color={colors.primary} size={40} count={2}/>
        );
    }

    return (
        <ScrollView>
            <CoverPhoto source={profilePicLink}/>
            <ProfilePicture src={profilePicLink}/>
            <UserName username={firstName + ' ' + lastName}/>
            <UserBio bio={bio}/>
            {
                worksAt?.map((work, index) => (
                    <UserInfo info={'Worked at ' + work} key={index}>
                        <Entypo name='suitcase' size={20} color="black" style={{marginRight: 10}}/>
                    </UserInfo>
                ))
            }
            {
                studiedAt?.map((study, index) => (
                    <UserInfo info={"Studied at " + study} key={index}>
                        <Entypo name='graduation-cap' size={20} color="black" style={{marginRight: 10}}/>
                    </UserInfo>
                ))
            }
            {<UserInfo info={"Lives in " + livesIn}>
                <Entypo name='home' size={20} color="black" style={{marginRight: 10}}/>
            </UserInfo> && livesIn}
            {<UserInfo info={"From " + countryFrom}>
                <Entypo name='location-pin' size={20} color="black" style={{marginRight: 10}}/>
            </UserInfo> && countryFrom}
            {<UserInfo info={'Joined ' + joined}>
                <Entypo name='clock' size={20} color="black" style={{marginRight: 10}}/>
            </UserInfo> && joined}
            <AppButton
                title='Edit Public Details'
                style={{width: '90%', alignSelf: 'center'}}
                onPress={() => navigation.navigate("UserDetailsScreen")}
            />
            <Friends />
        </ScrollView>
    );
};

export default UserProfileScreen;