import { fs } from "@/utils/fs";
import { scale } from "@/utils/scale";
import { vScale } from "@/utils/vScale";
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    StyleSheet
} from "react-native";

const COLORS = {
    dark: '#1B3B36',
    cream: '#F5F3E7',
    gray: '#6B7280',
    border: '#D9DED9',
    borderFocus: '#1B3B36',
    ring: '#CFE0D3',
    bg: '#FFFFFF',
};

export default function NameInputScreen({
    onContinue,
}: {
    onContinue: (name: string) => void;
    isActive: boolean;
}) {
    const [name, setName] = useState('');
    const canContinue = name.trim().length > 0;

    const handleContinue = () => {
        onContinue(name.trim());
    };
    return (
        <KeyboardAvoidingView
            style={styles.container}
        >

        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: scale(24),
        paddingTop: scale(100),
    },
    dots: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: scale(6),
        marginBottom: scale(0),
    },
    dotInactive: {
        width: scale(8),
        height: scale(8),
        borderRadius: scale(4),
        backgroundColor: '#D6E3D9',
    },
    dotActive: {
        width: scale(22),
        height: scale(8),
        borderRadius: scale(4),
        backgroundColor: COLORS.dark,
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: scale(200),
        marginTop: vScale(80),
    },
    avatarWrap: {
        width: scale(140),
        height: scale(140),
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: scale(28),
    },
    ringOuter: {
        position: 'absolute',
        width: scale(140),
        height: scale(140),
        borderRadius: scale(70),
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: COLORS.ring,
    },
    ringInner: {
        position: 'absolute',
        width: scale(112),
        height: scale(112),
        borderRadius: scale(56),
        borderWidth: 1,
        borderColor: '#E4EDE6',
    },
    avatarCircle: {
        width: scale(88),
        height: scale(88),
        borderRadius: scale(44),
        backgroundColor: '#EAF1EA',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: scale(4) },
        shadowOpacity: 0.08,
        shadowRadius: scale(10),
        elevation: 2,
    },
    avatarInitial: {
        fontSize: fs(34),
        fontWeight: '700',
        color: COLORS.dark,
    },
    title: {
        fontSize: fs(26),
        fontWeight: '700',
        color: COLORS.dark,
        textAlign: 'center',
        marginBottom: scale(8),
        fontFamily: 'Aeonik-Medium',
    },
    subtitle: {
        fontSize: fs(15),
        color: COLORS.gray,
        textAlign: 'center',
        lineHeight: fs(22),
        marginBottom: scale(40),
        paddingHorizontal: scale(20),
    },
    inputWrap: {
        width: '100%',
        alignItems: 'center',
    },
    inputRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: scale(12),
    },
    input: {
        flex: 1,
        fontSize: fs(22),
        fontWeight: '600',
        color: COLORS.dark,
        textAlign: 'center',
        paddingVertical: scale(10),
    },
    underlineTrack: {
        width: '180%',
        height: scale(2),
        alignItems: 'center',
    },
    underlineFill: {
        height: scale(2),
        borderRadius: scale(1),
    },
    fab: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(20),
        backgroundColor: COLORS.dark,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: scale(3) },
        shadowOpacity: 0.15,
        shadowRadius: scale(6),
        elevation: 3,
        marginRight: scale(24),
    },
    fabDisabled: {
        backgroundColor: '#B7C4BB',
        shadowOpacity: 0,
        elevation: 0,
    },
    PlaceHolderText: {
        position: 'absolute',
        left: 0,
        right: 0,
        fontSize: fs(22),
        color: COLORS.gray,
        textAlign: 'center',
        paddingVertical: scale(10),
        fontFamily: 'Aeonik-Medium',
    },
});