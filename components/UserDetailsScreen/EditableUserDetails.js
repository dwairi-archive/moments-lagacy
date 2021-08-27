import React from "react";
import UserDetail from "./UserDetail";


const EditableUserDetails = props => {
    return (
        <>
            <UserDetail type='bio'/>
            <UserDetail type='work'/>
            <UserDetail type='study'/>
            <UserDetail type='livesIn'/>
            <UserDetail type='from'/>
        </>
    );
};


export default EditableUserDetails;