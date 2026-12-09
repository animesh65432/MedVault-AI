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
    removeUserData: () => Promise<void>;
}

const UserName_Key = "UserName"
const User_Age_Key = "UserAge"
const User_Sex_Key = "UserSex"
const User_Language_Key = "UserLanguage"
const User_City_Key = "UserCity"
const User_ProfilePic_Key = "UserProfilePic"
const User_ProfileOnboardingComplete_Key = "UserProfileOnboardingComplete"
const User_NotificationPermission_Key = "User_NotificationPermission"
const User_CameraPermission_Key = "User_CameraPermission"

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
    Notification: false,
    removeUserData: async () => { }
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

    const loadIntial = async () => {
        try {
            const storedUserName = await AsyncStorage.getItem(UserName_Key);
            const storedAge = await AsyncStorage.getItem(User_Age_Key);
            const storedSex = await AsyncStorage.getItem(User_Sex_Key);
            const storedLanguage = await AsyncStorage.getItem(User_Language_Key);
            const storedCity = await AsyncStorage.getItem(User_City_Key);
            const storedProfilePic = await AsyncStorage.getItem(User_ProfilePic_Key);
            const storedProfileOnboardingComplete = await AsyncStorage.getItem(User_ProfileOnboardingComplete_Key);
            const storedNotificationPermission = await AsyncStorage.getItem(User_NotificationPermission_Key);
            const reponse = await AsyncStorage.getItem(User_CameraPermission_Key);

            if (storedUserName) setUserName(storedUserName);
            if (storedAge) setAge(Number(storedAge));
            if (storedSex) setSex(storedSex as SexType);
            if (storedLanguage) setLanguage(storedLanguage as LanguageType);
            if (storedCity) setCity(storedCity);
            if (storedProfilePic) setProfilePic(storedProfilePic);
            if (storedProfileOnboardingComplete) setProfileOnboardingComplete(storedProfileOnboardingComplete === "true");
            if (storedNotificationPermission) setNotification(storedNotificationPermission === "granted");
            if (reponse) setCamera(reponse === "granted");
        } catch (e) {
            console.error("Failed to load user data", e)
        }
        finally {
            setIsHydrated(true)
        }
    }

    const OnChangeUserName = async (name: string) => {
        setUserName(name)
        try {
            if (name) {
                await AsyncStorage.setItem(UserName_Key, name)
            }
        } catch (e) {
            console.error("Failed to save user name", e)
        }
    }

    const OnChangeAge = async (age: number | null) => {
        setAge(age)
        try {
            if (age) {
                await AsyncStorage.setItem(User_Age_Key, age.toString())
            }
        } catch (e) {
            console.error("Failed to save age", e)
        }
    }

    const OnChangeProfilePic = async (pic: string | null) => {
        setProfilePic(pic)
        try {
            if (pic) {
                await AsyncStorage.setItem(User_ProfilePic_Key, pic)
            }
        } catch (e) {
            console.error("Failed to save profile picture", e)
        }
    }

    const OnChangeLanguage = async (lang: LanguageType) => {
        setLanguage(lang)
        try {
            if (lang) {
                await AsyncStorage.setItem(User_Language_Key, lang)
            }
        } catch (e) {
            console.error("Failed to save language", e)
        }
    }

    const OnChangeCity = async (city: string | null) => {
        setCity(city)
        try {
            if (city) {
                await AsyncStorage.setItem(User_City_Key, city)
            }
        } catch (e) {
            console.error("Failed to save city", e)
        }
    }

    const OnChangeSex = async (sex: SexType) => {
        setSex(sex)
        try {
            if (sex) {
                await AsyncStorage.setItem(User_Sex_Key, sex)
            }
        } catch (e) {
            console.error("Failed to save sex", e)
        }
    }

    const OnChangeProfileOnboardingComplete = async (complete: boolean) => {
        setProfileOnboardingComplete(complete)
        try {
            if (complete) {
                await AsyncStorage.setItem(User_ProfileOnboardingComplete_Key, complete ? "true" : "false")
            }
        } catch (e) {
            console.error("Failed to save profile onboarding complete status", e)
        }
    }

    const requestCameraPermission = async () => {
        const reponse = await ImagePicker.requestCameraPermissionsAsync();
        await AsyncStorage.setItem(User_CameraPermission_Key, reponse.status === "granted" ? "granted" : "denied");
        setCamera(reponse.status === "granted")
    }

    const requestNotificationPermission = async () => {
        try {
            const response = await registerForNotifications();
            await AsyncStorage.setItem(User_NotificationPermission_Key, response ? "granted" : "denied");
            setNotification(response);
        }
        catch (e) {
            console.log("Failed to request notification permission", e)
        }
    }

    const removeUserData = async () => {
        try {
            await AsyncStorage.removeItem(UserName_Key);
            await AsyncStorage.removeItem(User_Age_Key);
            await AsyncStorage.removeItem(User_Sex_Key);
            await AsyncStorage.removeItem(User_Language_Key);
            await AsyncStorage.removeItem(User_City_Key);
            await AsyncStorage.removeItem(User_ProfilePic_Key);
            await AsyncStorage.removeItem(User_ProfileOnboardingComplete_Key);
            await AsyncStorage.removeItem(User_NotificationPermission_Key);
            await AsyncStorage.removeItem(User_CameraPermission_Key);

            setUserName("");
            setAge(null);
            setSex(null);
            setLanguage("English");
            setCity(null);
            setProfilePic(null);
            setProfileOnboardingComplete(false);
            setNotification(false);
            setCamera(false);

        } catch (e) {
            console.error("Failed to remove user data", e)
        }
    }

    useEffect(() => {
        loadIntial()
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
            Notification,
            removeUserData
        }}>
            {children}
        </UserContext.Provider>
    )
}
