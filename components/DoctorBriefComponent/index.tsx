import { C } from '@/constants/theme'
import { scale } from '@/utils/scale'
import { vScale } from '@/utils/vScale'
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
        backgroundColor: C.bg,
        display: "flex",
        flexDirection: "column",
        paddingHorizontal: scale(20),
        paddingVertical: vScale(40),
        gap: vScale(10)
    }
})

export default DoctorBriefComponent