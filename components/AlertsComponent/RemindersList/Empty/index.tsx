import { fs } from "@/utils/fs"
import { vScale } from "@/utils/vScale"
import React from "react"
import { Image, StyleSheet, Text, View } from "react-native"

const Empty: React.FC = () => {
    return (
        <View style={styles.Container}>
            <View
                style={styles.IconContainer}
            >
                <Image
                    style={styles.image}
                    resizeMode="contain"
                    source={require("../../../../assets/images/reminder.png")}
                />
                <Text style={styles.text}>No Upcoming Alerts </Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        display: "flex",
        alignItems: "center",
        marginTop: vScale(250)
    },
    text: {
        fontFamily: "Aeonik-Medium",
        fontSize: fs(24)
    },
    IconContainer: {
        display: "flex",
        flexDirection: "column",
    },
    image: {
        width: vScale(250),
        height: vScale(100)
    }
})
export default Empty