import * as firebase from "firebase";
import uuid from "uuid";
import {loadUserInfo} from "./loadUserInfo";
import {BEARER, HOST_IP} from "../../../constants/constants";


export const updateCoverPicture = (uri) => {
    return async (dispatch, getState) => {
        const blob = await new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.onload = function () {
                resolve(xhr.response);
            };
            xhr.onerror = function (e) {
                console.log(e);
                reject(new TypeError("Network request failed"));
            };
            xhr.responseType = "blob";
            xhr.open("GET", uri, true);
            xhr.send(null);
        });

        const ref = firebase.storage().ref().child(uuid.v4());
        const snapshot = await ref.put(blob);

        // We're done with the blob, close and release it
        blob.close();

        const downloadUrl = await snapshot.ref.getDownloadURL();
        console.log(downloadUrl, "DOWNLOAD");
        const savedDownloadUrl = await sendImageUrlToApi(downloadUrl, getState().auth.accessToken);
        dispatch(loadUserInfo(getState().auth.email)); //TODO
    };
};

const sendImageUrlToApi = async (imageUrl, accessToken) => {
    const response = await fetch(`${HOST_IP}/details/cover_pictures`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `${BEARER}${accessToken}`
        },
        body: JSON.stringify({'pictureUrl': imageUrl})
    });

    if (!response.ok) {
        console.log(response.status, " !!");
        return;
    }

    return await response.text();
};