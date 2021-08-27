import React from "react";
import {useDispatch, useSelector} from "react-redux";
import MultiValuesDetailsSection from "./MultiValuesDetailsSection";
import SingleValueDetailSection from "./SingleValueDetailSection";
import {addWork} from "../../store/actions/userActions/addWork";
import {editWork} from "../../store/actions/userActions/editWork";
import {addEducation} from "../../store/actions/userActions/addEducation";
import {editEducation} from "../../store/actions/userActions/editEducation";
import {addLivingPlace} from "../../store/actions/userActions/addLivingPlace";
import {addCountry} from "../../store/actions/userActions/addCountry";
import {deleteWork} from "../../store/actions/userActions/deleteWork";
import {deleteEducation} from "../../store/actions/userActions/deleteEducation";
import {deleteCurrentCity} from "../../store/actions/userActions/deleteCurrentCity";
import {deleteCountry} from "../../store/actions/userActions/deleteCountry";
import {addBio} from "../../store/actions/userActions/addBio";
import {deleteBio} from "../../store/actions/userActions/deleteBio";

const UserDetail = props => {

    const {type} = props;

    const userDetails = useSelector(state => state.user.user.appUserDetails);
    const {educations, works, livesIn, country, bio} = userDetails;
    const dispatch = useDispatch();

    switch (type) {
        case "bio":
            return (
                <SingleValueDetailSection
                    value={bio}
                    title='Bio'
                    prefix=''
                    iconName='feather'
                    btnTitle='Add Bio'
                    newValueModalTitle='Add Bio'
                    editValueModalTitle='Edit Bio'
                    addNewValueHandler={(bio) => dispatch(addBio(bio))}
                    editValueHandler={(editedBio, newBio) => dispatch(addBio(newBio))}
                    deleteValueHandler={(bio) => dispatch(deleteBio(bio))}
                />
            );
        case "work":
            return (
                <MultiValuesDetailsSection
                    values={works}
                    title='Work'
                    prefix='Worked At'
                    iconName='suitcase'
                    btnTitle='Add Work Experience'
                    newValueModalTitle='Add Work Experience'
                    editValueModalTitle='Edit Work'
                    addNewValueHandler={(newWork) => dispatch(addWork(newWork))}
                    editValueHandler={(editedWork, newWork) => dispatch(editWork(editedWork, newWork))}
                    deleteValueHandler={(work) => dispatch(deleteWork(work))}
                />
            );
        case "study":
            return (
                <MultiValuesDetailsSection
                    values={educations}
                    title='Education'
                    prefix='Studied At'
                    iconName='graduation-cap'
                    btnTitle='Add School or College'
                    newValueModalTitle='Add New School or College'
                    editValueModalTitle='Edit School or College'
                    addNewValueHandler={(newEdu) => dispatch(addEducation(newEdu))}
                    editValueHandler={(editedEdu, newEdu) => dispatch(editEducation(editedEdu, newEdu))}
                    deleteValueHandler={(education) => dispatch(deleteEducation(education))}
                />
            );
        case "livesIn":
            return (
                <SingleValueDetailSection
                    value={livesIn}
                    title='Current City'
                    prefix='Lives in'
                    iconName='home'
                    btnTitle='Add Current City'
                    newValueModalTitle='Add Current City'
                    editValueModalTitle='Edit Current City'
                    addNewValueHandler={(newCity) => dispatch(addLivingPlace(newCity))}
                    editValueHandler={(prevLivingPlace, newLivingPlace) => dispatch(addLivingPlace(newLivingPlace))}
                    deleteValueHandler={() => dispatch(deleteCurrentCity())}
                />
            );
        case "from":
            return (
                <SingleValueDetailSection
                    value={country}
                    title='Country'
                    prefix='From'
                    iconName='location-pin'
                    btnTitle='Add Country'
                    newValueModalTitle='Add Country'
                    editValueModalTitle='Edit Country'
                    addNewValueHandler={(newCountry) => dispatch(addCountry(newCountry))}
                    editValueHandler={(prevCountry, newCountry) => dispatch(addCountry(newCountry))}
                    deleteValueHandler={() => dispatch(deleteCountry())}
                />
            );
        default:
            return null;
    }
};

export default UserDetail;