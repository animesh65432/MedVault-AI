import { C } from '@/constants/theme'
import { scale } from '@/utils/scale'
import React from 'react'
import { StyleSheet, View } from 'react-native'
import Navbar from './Navbar'
import Stats from './Stats'

const DoctorBriefComponent: React.FC = () => {
    return (
        <View style={styles.Container}>
            <Navbar />
            <Stats />
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: C.sheet,
        display: "flex",
        flexDirection: "column",
        gap: scale(7)
    }
})

export default DoctorBriefComponent