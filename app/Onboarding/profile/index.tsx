import OnbStep from '@/components/OnbStep'
import { Btn, Segmented, Small } from '@/components/ui'
import { C } from '@/constants/theme'
import { UserContext } from '@/context/User'
import { LanguageOptions } from '@/utils/constants'
import { fs } from '@/utils/fs'
import { scale } from '@/utils/scale'
import { vScale } from '@/utils/vScale'
import { useRouter } from 'expo-router'
import React, { useContext } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

const OnbProfile: React.FC = () => {
    const router = useRouter();
    const { OnChangeSex, OnChangeCity, OnChangeAge, userName, Age, Sex, Language, City, OnChangeUserName, OnChangeLanguage } = useContext(UserContext);
    return (
        <OnbStep
            step={1}
            title="Let's set up your vault"
            sub="This stays on your phone. We don't store it anywhere else."
            footer={
                <Btn
                    kind="pri"
                    label="Continue"
                    disabled={!userName.trim()}
                    onPress={() => router.push('/Onboarding/consent')}
                />
            }
        >
            <View style={{ gap: 6 }}>
                <Text
                    numberOfLines={2}
                    style={styles.InputTitle}
                >
                    Your name
                </Text>
                <TextInput
                    placeholder="e.g. Animesh Dutta"
                    placeholderTextColor="#8A968F"
                    autoFocus
                    autoCapitalize="words"
                    accessibilityLabel="Your name"
                    style={styles.Input}
                    onChangeText={OnChangeUserName}
                    value={userName}
                />
            </View>
            <View style={styles.topBelowContainer}>
                <View style={styles.topBelowContainerNavbar}>
                    <Text
                        numberOfLines={2}
                        style={styles.InputTitle}
                    >
                        Age
                    </Text>
                    <TextInput
                        keyboardType="number-pad"
                        placeholder="24"
                        placeholderTextColor="#8A968F"
                        accessibilityLabel="Age"
                        style={styles.Input}
                        value={Age === null ? '' : String(Age)}
                        onChangeText={(text) => OnChangeAge(text ? Number(text) : null)}
                    />
                </View>
                <View style={styles.topBelowContainerNavbar}>
                    <Text
                        numberOfLines={2}
                        style={styles.InputTitle}
                    >
                        City
                    </Text>
                    <TextInput
                        keyboardType="default"
                        placeholder="Kolkata"
                        placeholderTextColor="#8A968F"
                        accessibilityLabel="City"
                        style={styles.Input}
                        onChangeText={OnChangeCity}
                        value={City ?? ''}
                    />
                </View>
            </View>
            <View style={{ gap: 6 }}>
                <Text
                    numberOfLines={2}
                    style={styles.InputTitle}
                >
                    Sex
                </Text>
                <Segmented
                    value={Sex || "Other"}
                    onChange={(sex) => {
                        OnChangeSex(sex)
                    }}
                    options={[['Female', 'Female'], ['Male', 'Male'], ['Other', 'Other']]}
                />
            </View>
            <View style={styles.LanguageContainerItem}>
                <Small>Explain my documents in</Small>
                <View style={styles.LanguageWrapper}>
                    {LanguageOptions.map((l, i) => (
                        <Pressable
                            key={i}
                            onPress={() => OnChangeLanguage(l as NonNullable<typeof Language>)}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: Language === l }}
                            style={{
                                borderWidth: 1.5,
                                borderColor: Language === l ? C.brand : C.line,
                                backgroundColor: Language === l ? C.brand : C.paper,
                                borderRadius: scale(999),
                                paddingHorizontal: scale(14),
                                paddingVertical: vScale(8)
                            }}
                        >
                            <Text style={{
                                color: Language === l ? C.onBrand : C.ink,
                                fontFamily: 'Aeonik-Medium',
                                fontSize: fs(16)
                            }}>
                                {l}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </View>
        </OnbStep>
    )
}

const styles = StyleSheet.create({
    Input: {
        minHeight: vScale(52),
        borderWidth: 1.5,
        borderColor: C.line,
        borderRadius: scale(14),
        paddingHorizontal: scale(14),
        fontSize: fs(17),
        color: C.ink,
        backgroundColor: C.paper,
        fontFamily: 'Aeonik-Medium'
    },
    InputTitle: {
        fontSize: fs(17),
        color: C.muted,
        lineHeight: scale(18),
        fontFamily: 'Aeonik-Medium'
    },
    topBelowContainer: {
        flexDirection: 'row',
        gap: scale(12)
    },
    topBelowContainerNavbar: {
        flex: 1,
        gap: scale(10)
    },
    LanguageContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: scale(8)
    },
    LanguageWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: scale(8)
    },
    LanguageContainerItem: {
        display: "flex",
        flexDirection: "column",
        gap: scale(20)
    }
})

export default OnbProfile