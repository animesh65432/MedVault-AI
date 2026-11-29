import { fs } from '@/utils/fs';
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { useRef, useState } from 'react';
import {
    Image,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

type Props = {
    onContinue: (name: string) => void;
    isActive: boolean;
};

const NameInputScreen = ({ onContinue, isActive }: Props) => {
    const [name, setName] = useState('');
    const inputRef = useRef<TextInput>(null);
    const insets = useSafeAreaInsets();


    const handleContinue = () => {
        const trimmed = name.trim();

        if (trimmed.length === 0) {
            Keyboard.dismiss();
            Toast.show({
                type: 'error',
                text1: 'Name is required',
                text2: 'Please enter your name to continue',
            });
            return;
        }

        onContinue(trimmed);
    };

    return (
        <View style={styles.container}>
            <Image
                style={styles.image}
                resizeMode="contain"
                source={require('../../../assets/images/NameInputScreen.png')}
            />

            <KeyboardStickyView offset={{ closed: 0, opened: 0 }}>
                <View
                    style={[
                        styles.belowContainer,
                        { paddingBottom: insets.bottom + scale(16) },
                    ]}
                >
                    <View>
                        <Text style={styles.title}>What's your name?</Text>
                        <Text style={styles.subtitle}>
                            We'll use this name on your profile and to personalize the app for you.
                        </Text>
                    </View>

                    <TextInput
                        ref={inputRef}
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                        placeholder="Enter your name"
                        placeholderTextColor="#9CA3AF"
                        autoCapitalize="words"
                        autoComplete="name"
                        textContentType="name"
                        returnKeyType="done"
                        maxLength={50}
                        onSubmitEditing={handleContinue}
                    />

                    <TouchableOpacity
                        style={[
                            styles.continueButton,
                            name.trim().length === 0 && styles.continueButtonDim,
                        ]}
                        activeOpacity={0.85}
                        onPress={handleContinue}
                    >
                        <Text style={styles.continueText}>Continue</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardStickyView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    image: {
        width: '100%',
        flex: 1,
    },
    belowContainer: {
        gap: scale(20),
        backgroundColor: '#FFFFFF',
        paddingTop: scale(8),
    },
    title: {
        color: '#1B3B36',
        fontSize: fs(35),
        lineHeight: fs(60),
        fontFamily: 'Aeonik-Medium',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: fs(16),
        fontFamily: 'Aeonik-Regular',
        color: '#6B7280',
        width: '92%',
        alignSelf: 'center',
        textAlign: 'center',
    },
    input: {
        width: '90%',
        alignSelf: 'center',
        height: vScale(50),
        backgroundColor: '#F0F2F7',
        borderRadius: scale(30),
        paddingHorizontal: scale(24),
        color: '#1B3B36',
        fontFamily: 'Aeonik-Medium',
        fontSize: fs(18)
    },
    continueButton: {
        width: '90%',
        alignSelf: 'center',
        borderRadius: scale(30),
        backgroundColor: '#0D483F',
        paddingVertical: scale(18),
    },
    continueButtonDim: {
        opacity: 0.5,
    },
    continueText: {
        textAlign: 'center',
        fontFamily: 'Aeonik-Medium',
        color: '#FFFFFF',
        fontSize: fs(20),
    },
});

export default NameInputScreen