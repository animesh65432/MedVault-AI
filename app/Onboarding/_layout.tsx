import { C } from '@/constants/theme';
import { Stack } from 'expo-router';

export default function OnboardingLayout() {
    return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg }, animation: 'slide_from_right' }} />;
}
