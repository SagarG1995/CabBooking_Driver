import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { Modal } from 'react-native'
import { Image } from 'react-native'
import { Entypo } from '@expo/vector-icons';

const InvoiceModal = (props) => {
    console.log(props.invoice);
    return (
        <Modal
            animationType="fade"
            // transparent={true}
            // statusBarTranslucent={true}
            visible={true}
        >
            <View style={styles.modalContainer}>
                <TouchableOpacity style={{ alignSelf: 'flex-end', padding: 15 }} onPress={props.onClose}>
                    <Entypo name="cross" size={30} color="black" />
                </TouchableOpacity>
                <View style={styles.modalBody}>
                    <View style={styles.block}>
                        <Image
                            style={styles.catPic}
                            // source={{uri:props.route.params.data?.driverData?.image}}
                            source={{
                                uri: props.invoice?.customer?.picture
                            }}
                        />
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}
                        >
                            <Text style={styles.label}>Customer Name :</Text>
                            <Text style={styles.text}>
                                {props.invoice?.customer?.first_name}{" "}
                                {props.invoice?.customer?.last_name}
                            </Text>
                        </View>


                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 15,
                            }}
                        >
                            <Text style={styles.label}>Total Time:</Text>
                            <Text style={styles.text}>
                                {/* {props.data?.driver?.driverVehicleModel} */}
                            </Text>
                        </View>
                        {/* <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 10,
                            }}
                        >
                            <Text style={styles.label}>Vehicle Number:</Text>
                            <Text style={styles.text}>{props.data?.driver?.number}</Text>
                        </View> */}
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 15,
                            }}
                        >
                            <Text style={styles.label}>Pickup Point:</Text>
                            <Text style={styles.text}>{props.invoice?.pickup_point}</Text>
                        </View>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 15,
                            }}
                        >
                            <Text style={styles.label}>Drop Point:</Text>
                            <Text
                                style={[styles.text, { width: "70%", textAlign: "right" }]}
                                numberOfLines={2}
                            >
                                {props.invoice?.destination_point}
                            </Text>
                        </View>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 15,
                            }}
                        >
                            <Text style={styles.label}>Price:</Text>
                            <Text
                                style={[styles.text, { width: "70%", textAlign: "right" }]}
                                numberOfLines={2}
                            >
                                {props.invoice?.price}
                            </Text>
                        </View>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 15,
                            }}
                        >
                            <Text style={styles.label}>Price per km:</Text>
                            <Text
                                style={[styles.text, { width: "70%", textAlign: "right" }]}
                                numberOfLines={2}
                            >
                                {props.invoice?.price_per_km}
                            </Text>
                        </View>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 15,
                            }}
                        >
                            <Text style={styles.label}>Distance travelled:</Text>
                            <Text
                                style={[styles.text, { textAlign: "right" }]}
                                numberOfLines={2}
                            >
                                {props.invoice?.distance} 
                            </Text>
                        </View>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: 15,
                            }}
                        >
                            <Text style={styles.label}>Ride:</Text>
                            <Text style={styles.text}>
                                {props.invoice?.service_type}
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.total}>Total Amount : ₹{props.invoice?.price}</Text>

                </View>
                <TouchableOpacity style={styles.btn}>
                    <Text style={styles.btntext}>Rate your Customer</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    )
}

export default InvoiceModal


const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: '#fff',
        paddingBottom: 30
    },
    modalBody: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: "center",
        paddingHorizontal: 15,
    },
    block: {
        paddingHorizontal: 15,
        paddingBottom: 20,
        borderColor: "#DCDCDC",
        borderWidth: 1,
        borderRadius: 5,
        paddingTop: 100
    },
    label: {
        fontSize: 14,
        color: "#000",
        fontFamily: "Nunito600",
        fontWeight: "bold",
    },
    text: {
        fontSize: 13,
        color: "#000",
        fontFamily: "Nunito500",
    },
    catPic: {
        width: 113,
        height: 113,
        borderRadius: 113,
        overflow: "hidden",
        position: 'absolute',
        left: '50%',
        transform: [{
            translateX: -40
        }],
        top: -50
    },
    total: {
        fontSize: 20,
        color: "#000",
        fontFamily: "Nunito600",
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 50
    },
    btn: {
        backgroundColor: '#F6FA00',
        marginHorizontal: 20,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    btntext: {
        fontSize: 14,
        color: "#000",
        fontFamily: "Nunito600",
        fontWeight: 'bold',
        textAlign: 'center',
        textDecorationLine: 'underline'
    }
})