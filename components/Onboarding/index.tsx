import { OnboardingContext } from '@/context';
import { Steps } from "@/utils/constants";
import React, { useContext, useRef, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import BelowNavbar from './BelowNavbar';
import Navbar from './Navbar';
import Step from './Step';

const OnboardingScreen: React.FC = () => {
    const ref = useRef<ScrollView>(null);
    const { width } = useWindowDimensions();
    const [page, setpage] = useState(0);
    const { setOnboardingCompleteAndCache } = useContext(OnboardingContext);
    const last = page === Steps.length - 1;

    const goNext = (n: number) => {
        ref.current?.scrollTo({ x: n * width, animated: true });
        setpage(n);
    };

    const finishOnboarding = async () => {
        await setOnboardingCompleteAndCache(true);
    };


    const next = () => {
        goNext(page + 1)
    };

    return (
        <View style={styles.container}>
            <Navbar />
            <ScrollView
                style={styles.container}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                scrollEventThrottle={16}
                ref={ref}
            >
                {Steps.map(({ title, subtitle, path }) => (
                    <Step
                        key={title}
                        title={title}
                        subtitle={subtitle}
                        imagePath={path}
                    />
                ))}
            </ScrollView>
            <BelowNavbar
                goTo={goNext}
                onFinish={finishOnboarding}
                onSkip={finishOnboarding}
                last={last}
                page={page}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3F1E8"
    }
});

export default OnboardingScreen;