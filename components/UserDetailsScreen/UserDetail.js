import React, {useState} from "react";
import {View, StyleSheet, TouchableOpacity} from "react-native";
import AppText from "../shared/AppText";
import {Entypo, FontAwesome5} from "@expo/vector-icons";
import AppButton from "../shared/AppButton";
import {useTheme} from "@react-navigation/native";
import NewDetailModal from "./NewDetailModal";


const Row = props => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    return (
        <>
            <NewDetailModal
                isVisible={isModalVisible}
                setIsVisible={setIsModalVisible}
                onSave={(text) => console.log(text)}
                title={"Change " + props.title}
                value={props.value}
            />
            <TouchableOpacity style={styles.container} onPress={() => setIsModalVisible(true)}>
                <View style={styles.rowLeft}>
                    <Entypo name={props.icon} style={styles.leftIcon} size={22}/>
                    <AppText style={styles.text}>{props.prefix + " " + props.value}</AppText>
                </View>
                <FontAwesome5 name="pen" style={styles.rightIcon} size={20}/>
            </TouchableOpacity>
        </>
    );

};


const DetailsSection = props => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    return (
        <View style={{padding: 10}}>
            <NewDetailModal
                isVisible={isModalVisible}
                setIsVisible={setIsModalVisible}
                onSave={(text) => console.log(text)}
                prefix={props.prefix}
                title={"Add New " + props.title}
            />
            <AppText b style={{fontSize: 20}}>{props.title}</AppText>
            {props.values?.map((value, index) => <Row key={index} title={props.title} value={value} icon={props.icon} prefix={props.prefix}/>)}
            {props.btnTitle && <AppButton title={props.btnTitle} style={styles.btn} onPress={() => setIsModalVisible(true)}/>}
        </View>
    );
}


const UserDetail = props => {

    const {type, values} = props;
    const {colors} = useTheme();

    switch (type) {
        case "work":
            return <DetailsSection title='Work' btnTitle='Add Work' values={values} icon='suitcase'
                                   prefix='Worked at'/>;
        case "study":
            return <DetailsSection title='Education' btnTitle='Add School or College' values={values}
                                   icon='graduation-cap' prefix='Studied at'/>;
        case "livesIn":
            return <DetailsSection title='Current City' values={values} icon='home' prefix='Lives in'/>;
        case "from":
            return <DetailsSection title='Country' values={values} icon='location-pin' prefix='From'/>;
        default:
            return null;
    }
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 10,
        minHeight: 60,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    text: {
        fontSize: 16,
        flexShrink: 1
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1
    },
    leftIcon: {
        marginRight: 10
    },
    rightIcon: {
        paddingLeft: 20,
    },
    btn: {
        backgroundColor: "#898F9C",
        shadowOpacity: 0,
        height: 35
    }
});

export default UserDetail;