import { registerForNotifications } from "@/utils/notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from 'expo-image-picker';
import React, { createContext, useEffect, useState } from "react";

type SexType = "Male" | "Female" | "Other"
type LanguageType = "हिन्दी" | "বাংলা" | "தமிழ்" | "తెలుగు" | "मराठी" | "ગુજરાતી" | "ಕನ್ನಡ" | "മലയാളം" | "ਪੰਜਾਬੀ" | "ଓଡ଼ିଆ" | "اردو" | "অসমীয়া" | "संस्कृतम्" | "मैथिली" | "संथाली" | "नेपाली" | "डोगरी" | "बोडो" | "मणिपुरी" | "English"

type UserNameContextType = {
    userName: string;
    Age: number | null;
    Sex: SexType | null;
    Language: LanguageType;
    City: string | null;
    OnChangeCity: (city: string | null) => Promise<void>;
    OnChangeAge: (age: number | null) => Promise<void>;
    OnChangeUserName: (name: string) => Promise<void>;
    OnChangeLanguage: (lang: LanguageType) => Promise<void>;
    Created: Date | null;
    setUserName: React.Dispatch<React.SetStateAction<string>>;
    setCreated: React.Dispatch<React.SetStateAction<Date | null>>;
    profilePic: string | null;
    OnChangeProfilePic: (pic: string | null) => Promise<void>;
    isHydrated: boolean;
    ProfileOnboardingComplete: boolean,
    OnChangeProfileOnboardingComplete: (complete: boolean) => Promise<void>;
    OnChangeSex: (sex: SexType) => Promise<void>;
    requestCameraPermission: () => Promise<void>;
    requestNotificationPermission: () => Promise<void>;
    Cemera: boolean;
    Notification: boolean;
}

const RECENT_SEARCHES_KEY = "UserName"

export const UserContext = createContext<UserNameContextType>({
    userName: "",
    Age: null,
    Sex: null,
    Language: "English",
    City: null,
    OnChangeCity: async (city: string | null) => { },
    OnChangeAge: async (age: number | null) => { },
    OnChangeUserName: async (name: string) => { },
    OnChangeLanguage: async (lang: LanguageType) => { },
    Created: null,
    setUserName: () => { },
    setCreated: () => { },
    profilePic: null,
    OnChangeProfilePic: async (pic: string | null) => { },
    isHydrated: false,
    ProfileOnboardingComplete: false,
    OnChangeProfileOnboardingComplete: async (complete: boolean) => { },
    OnChangeSex: async (sex: SexType) => { },
    requestCameraPermission: async () => { },
    requestNotificationPermission: async () => { },
    Cemera: false,
    Notification: false
})

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [Cemera, setCamera] = useState(false);
    const [Notification, setNotification] = useState(false);
    const [userName, setUserName] = React.useState<string>("")
    const [ProfileOnboardingComplete, setProfileOnboardingComplete] = React.useState<boolean>(false)
    const [Age, setAge] = React.useState<number | null>(null)
    const [Sex, setSex] = React.useState<SexType | null>(null)
    const [Language, setLanguage] = React.useState<LanguageType>("English")
    const [City, setCity] = React.useState<string | null>(null)
    const [profilePic, setProfilePic] = React.useState<string | null>(null)
    const [Created, setCreated] = React.useState<Date | null>(null)
    const [isHydrated, setIsHydrated] = React.useState<boolean>(false)

    const loadUserName = async () => {
        try {
            const stored = await AsyncStorage.getItem(RECENT_SEARCHES_KEY)
            const storeDate = await AsyncStorage.getItem(`${RECENT_SEARCHES_KEY}_created`)
            const profilePicStored = await AsyncStorage.getItem(`${RECENT_SEARCHES_KEY}_profilePic`)
            if (stored) {
                setUserName(stored)
            }
            if (storeDate) {
                setCreated(new Date(storeDate))
            }
            if (profilePicStored) {
                setProfilePic(profilePicStored)
            }
        } catch (e) {
            console.error("Failed to load user name", e)
        }
        finally {
            setIsHydrated(true)
        }
    }

    const OnChangeUserName = async (name: string) => {
        setUserName(name)
        setCreated(new Date())
        try {
            await AsyncStorage.setItem(RECENT_SEARCHES_KEY, name)
            await AsyncStorage.setItem(`${RECENT_SEARCHES_KEY}_created`, new Date().toISOString())
        } catch (e) {
            console.error("Failed to save user name", e)
        }
    }

    const OnChangeAge = async (age: number | null) => {
        setAge(age)
        try {
            if (age !== null) {
                await AsyncStorage.setItem(`${RECENT_SEARCHES_KEY}_age`, age.toString())
            } else {
                await AsyncStorage.removeItem(`${RECENT_SEARCHES_KEY}_age`)
            }
        } catch (e) {
            console.error("Failed to save age", e)
        }
    }

    const OnChangeProfilePic = async (pic: string | null) => {
        setProfilePic(pic)
        try {
            if (pic) {
                await AsyncStorage.setItem(`${RECENT_SEARCHES_KEY}_profilePic`, pic)
            } else {
                await AsyncStorage.removeItem(`${RECENT_SEARCHES_KEY}_profilePic`)
            }
        } catch (e) {
            console.error("Failed to save profile picture", e)
        }
    }

    const OnChangeLanguage = async (lang: LanguageType) => {
        setLanguage(lang)
        try {
            await AsyncStorage.setItem(`${RECENT_SEARCHES_KEY}_language`, lang)
        } catch (e) {
            console.error("Failed to save language", e)
        }
    }

    const OnChangeCity = async (city: string | null) => {
        setCity(city)
        try {
            if (city) {
                await AsyncStorage.setItem(`${RECENT_SEARCHES_KEY}_city`, city)
            }
            else {
                await AsyncStorage.removeItem(`${RECENT_SEARCHES_KEY}_city`)
            }
        } catch (e) {
            console.error("Failed to save city", e)
        }
    }

    const OnChangeSex = async (sex: SexType) => {
        setSex(sex)
        try {
            if (sex) {
                await AsyncStorage.setItem(`${RECENT_SEARCHES_KEY}_sex`, sex)
            } else {
                await AsyncStorage.removeItem(`${RECENT_SEARCHES_KEY}_sex`)
            }
        } catch (e) {
            console.error("Failed to save sex", e)
        }
    }

    const OnChangeProfileOnboardingComplete = async (complete: boolean) => {
        setProfileOnboardingComplete(complete)
        try {
            await AsyncStorage.setItem(`${RECENT_SEARCHES_KEY}_profileOnboardingComplete`, complete ? "true" : "false")
        } catch (e) {
            console.error("Failed to save profile onboarding complete status", e)
        }
    }

    const requestCameraPermission = async () => {
        const reponse = await ImagePicker.requestCameraPermissionsAsync();
        console.log("Camera permission response:", reponse);
        setCamera(reponse.status === "granted")
    }

    const requestNotificationPermission = async () => {
        try {
            const response = await registerForNotifications();
            setNotification(response);
        }
        catch (e) {
            console.log("Failed to request notification permission", e)
        }
    }

    useEffect(() => {
        loadUserName()
    }, []);

    return (
        <UserContext.Provider value={{
            userName,
            OnChangeUserName,
            Created,
            setUserName,
            setCreated,
            profilePic,
            OnChangeProfilePic,
            isHydrated,
            Age,
            Sex,
            Language,
            OnChangeAge,
            OnChangeLanguage,
            OnChangeProfileOnboardingComplete,
            ProfileOnboardingComplete,
            OnChangeSex,
            City,
            OnChangeCity,
            requestCameraPermission,
            requestNotificationPermission,
            Cemera,
            Notification
        }}>
            {children}
        </UserContext.Provider>
    )
}
