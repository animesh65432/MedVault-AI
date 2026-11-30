import SpechtoText from "@/components/SpeechtoText";
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { Feather, Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Pressable,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';

type Props = {
    message: string;
    setMessage: React.Dispatch<React.SetStateAction<string>>;
    handleSendMessage: () => void;
}

const InputBox: React.FC<Props> = ({ message, setMessage, handleSendMessage }) => {
    const [visible, setVisible] = useState(false);
    return (
        <View style={styles.Container}>
            <View style={styles.TextInputContainer}>

                <TextInput
                    value={message}
                    onChangeText={setMessage}
                    placeholder="Ask anything about your medical records..."
                    placeholderTextColor="#8A9994"
                    multiline
                    style={styles.Input}
                />

                <View style={styles.BottomContainer}>
                    <Feather
                        name="mic"
                        size={scale(24)}
                        color="#0D483F"
                        onPress={() => setVisible(true)}
                    />
                    <Pressable
                        style={[
                            styles.SendButton,
                            { opacity: message.trim() ? 1 : 0.5 }
                        ]}
                        disabled={!message.trim()}
                        onPress={() => {
                            handleSendMessage();
                            setMessage('')
                        }}
                    >
                        <Ionicons
                            name="send-sharp"
                            size={scale(22)}
                            color="white"
                        />
                    </Pressable>
                </View>
                {
                    visible &&
                    <SpechtoText
                        visible={visible}
                        setVisible={setVisible}
                        searchQuery={message}
                        setSearchQuery={setMessage}
                        addRecentSerchOrNot={false}
                    />
                }
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        width: '100%',
        paddingHorizontal: scale(10),
        paddingVertical: scale(20),
        paddingBottom: vScale(60)
    },
    TextInputContainer: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: scale(24),
        padding: scale(12),
        borderWidth: 1,
        borderColor: '#E5EBE8',
    },

    Input: {
        minHeight: scale(45),
        maxHeight: scale(120),
        fontSize: scale(18),
        color: '#173D35',
        textAlignVertical: 'top',
        padding: scale(8),
        fontFamily: "Aeonik-Regular",
    },

    BottomContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: scale(8),
    },

    IconButton: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(20),
        alignItems: 'center',
        justifyContent: 'center',
    },

    SendButton: {
        width: scale(42),
        height: scale(42),
        borderRadius: scale(21),
        backgroundColor: '#0D483F',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: "auto"
    },
})

export default InputBox
