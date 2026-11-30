import { OnboardingContext } from '@/context';
import React, { useContext, useRef } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';
import GetStarted from './GetStarted';
import Intro from "./Intro";
import StepFive from './StepFive';
import StepFour from './StepFour';
import StepOne from './StepOne';
import StepThree from './StepThree';
import StepTwo from './StepTwo';

const OnboardingScreen: React.FC = () => {
    const onboardingRef = useRef<Onboarding>(null);
    const { setOnboardingCompleteAndCache } = useContext(OnboardingContext);

    const finishOnboarding = async () => {
        await setOnboardingCompleteAndCache(true);
    };

    const skipToNextPage = () => {
        onboardingRef.current?.goNext();
    };

    return (
        <ImageBackground
            style={styles.container}
            resizeMode="cover"
            source={require('../../assets/images/backgroundImage.png')}
        >
            <Onboarding
                ref={onboardingRef}
                onSkip={finishOnboarding}
                onDone={finishOnboarding}
                bottomBarHighlight={false}
                bottomBarColor="transparent"
                pages={[
                    {
                        backgroundColor: 'transparent',
                        image: <View />,
                        title: <Intro skipToNextPage={skipToNextPage} />,
                        subtitle: '',
                    },
                    {
                        backgroundColor: 'transparent',
                        image: <View />,
                        title: <StepOne skipToNextPage={skipToNextPage} />,
                        subtitle: '',
                    },
                    {
                        backgroundColor: 'transparent',
                        image: <View />,
                        title: <StepTwo skipToNextPage={skipToNextPage} />,
                        subtitle: '',
                    },
                    {
                        backgroundColor: 'transparent',
                        image: <View />,
                        title: <StepThree skipToNextPage={skipToNextPage} />,
                        subtitle: '',
                    },
                    {
                        backgroundColor: 'transparent',
                        image: <View />,
                        title: <StepFour skipToNextPage={skipToNextPage} />,
                        subtitle: '',
                    },
                    {
                        backgroundColor: 'transparent',
                        image: <View />,
                        title: <StepFive skipToNextPage={skipToNextPage} />,
                        subtitle: '',
                    },
                    {
                        backgroundColor: 'transparent',
                        image: <View />,
                        title: <GetStarted />,
                        subtitle: '',
                    }
                ]}
            />
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
});

export default OnboardingScreen;