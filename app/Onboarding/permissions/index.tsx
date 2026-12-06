import OnbStep from "@/components/OnbStep";
import { Btn } from "@/components/ui";
import React from "react";
import { View } from "react-native";

const Permissions: React.FC = () => {
    return (
        <OnbStep
            step={3}
            title="Two quick permissions"
            sub="MedVault asks only for what it needs. You can change these any time in your phone's settings."
            footer={
                <Btn
                    kind="pri"
                    label="Continue"
                    onPress={() => { }}
                />
            }
            canBack
        >
            <View style={{ flex: 1 }} />
        </OnbStep>
    );
};

export default Permissions;