import UserIcon from '@/components/UserIcon'
import { C } from '@/constants/theme'
import { UserContext } from '@/context/User'
import { GetAllergiesCount, GetDocumentsCount, GetDocumentTypesCount } from '@/db/document'
import { scale } from '@/utils/scale'
import { vScale } from '@/utils/vScale'
import { useFocusEffect } from 'expo-router'
import { useSQLiteContext } from 'expo-sqlite'
import React, { useCallback, useContext, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'

type StatItemProps = {
    value: number | null
    label: string
    showDivider?: boolean
}

const StatItem: React.FC<StatItemProps> = ({ value, label, showDivider }) => (
    <View
        style={[styles.StatItem, showDivider && styles.StatDivider]}
        accessible
        accessibilityLabel={`${value ?? 0} ${label}`}
    >
        <Text style={styles.StatValue}>{value ?? '–'}</Text>
        <Text style={styles.StatLabel}>{label}</Text>
    </View>
)

const Stats: React.FC = () => {
    const db = useSQLiteContext()
    const { userName } = useContext(UserContext)
    const [counts, setCounts] = useState<{
        documents: number | null
        types: number | null
        allergies: number | null
    }>({ documents: null, types: null, allergies: null })

    useFocusEffect(
        useCallback(() => {
            let active = true
                ; (async () => {
                    try {
                        const [documents, types, allergies] = await Promise.all([
                            GetDocumentsCount(db),
                            GetDocumentTypesCount(db),
                            GetAllergiesCount(db),
                        ])
                        if (active) {
                            setCounts({ documents, types: types, allergies: allergies }) // swap in real values
                        }
                    } catch (error) {
                        console.log('Failed to fetch counts:', error)
                    }
                })()
            return () => {
                active = false
            }
        }, [db])
    )

    return (
        <View style={styles.Container}>
            <View style={styles.UserDetails}>
                <View style={styles.UserText}>
                    <Text style={styles.UserName} numberOfLines={1} adjustsFontSizeToFit>
                        {userName}
                    </Text>
                    <Text style={styles.MedicalOverview}>Medical Overview</Text>
                </View>
                <UserIcon />
            </View>

            <View style={styles.StatsPanel}>
                <StatItem
                    value={counts.documents}
                    label="Documents"
                    showDivider
                />
                <StatItem
                    value={counts.types}
                    label="Types"
                    showDivider
                />
                <StatItem
                    value={counts.allergies}
                    label="Allergies"
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        backgroundColor: C.brand2,
        gap: vScale(16),
        borderRadius: scale(24),
        padding: scale(18),
        // soft elevation
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: scale(12),
        shadowOffset: { width: 0, height: vScale(6) },
        elevation: 6,
    },
    UserDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: scale(12),
    },
    UserText: {
        flex: 1,
    },
    PatientProfile: {
        fontFamily: 'Aeonik-Regular',
        fontSize: scale(14),
        color: C.sheet,
        opacity: 0.8,
    },
    UserName: {
        fontFamily: 'Aeonik-Medium',
        fontSize: scale(30),
        color: C.sheet,
        marginVertical: vScale(2),
    },
    MedicalOverview: {
        fontFamily: 'Aeonik-Thin',
        fontSize: scale(13),
        color: C.sheet,
        opacity: 0.85,
        letterSpacing: 0.5,
    },
    StatsPanel: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: scale(16),
        paddingVertical: vScale(12),
    },
    StatItem: {
        flex: 1,
        alignItems: 'center',
        gap: vScale(2),
    },
    StatDivider: {
        borderRightWidth: StyleSheet.hairlineWidth * 2,
        borderRightColor: 'rgba(255,255,255,0.3)',
    },
    StatValue: {
        fontFamily: 'Aeonik-Medium',
        fontSize: scale(24),
        color: C.sheet,
    },
    StatLabel: {
        fontFamily: 'Aeonik-Regular',
        fontSize: scale(12),
        color: C.sheet,
        opacity: 0.8,
    },
})

export default Stats