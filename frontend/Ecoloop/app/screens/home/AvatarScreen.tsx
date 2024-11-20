import React, {useEffect, useState} from "react";
import {Text} from "native-base";
import BackgroundContainer from "../../common/BackgroundContainer";
import {getAvatarIdFromDatabase} from "../../database/database"

function AvatarScreen() {

    const [avatarId, setAvatarId] = useState(null);

    useEffect(() => {
        const getAvatarId = async () => {
            try {
                const fetchedAvatarId = await getAvatarIdFromDatabase();
                setAvatarId(fetchedAvatarId)

            } catch (error) {
                console.error('Error getting avatar ID:', error.message);
            }
        };

        getAvatarId();
    }, []);

    return (
        <BackgroundContainer>
            <Text>{avatarId}</Text>
        </BackgroundContainer>
    );
}

export default AvatarScreen;
