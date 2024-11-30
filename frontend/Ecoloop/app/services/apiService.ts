import config from "../../config";

const API_ENDPOINT = config.API_ENDPOINT;

const CREATE_USER_ENDPOINT_API = `${API_ENDPOINT}/user/create`;
const ADD_AVATAR_INFO_ENDPOINT = `${API_ENDPOINT}/user/addAvatarInfo`;

/**
 * Registers a user in the API.
 */
export async function registerUserAPI(username: string, email: string, password: string) {
    const response = await fetch(CREATE_USER_ENDPOINT_API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({username, email, password}),
    });

    console.log(response)

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to register user on API.');
    }

    return await response.json();
}

/**
 * Updates the avatar information for the user in the database.
 */
export async function updateAvatarInfo(userId: string, token: string, avatarId: string) {
    const response = await fetch(
        `${ADD_AVATAR_INFO_ENDPOINT}?userId=${encodeURIComponent(userId)}&token=${encodeURIComponent(token)}&avatarId=${encodeURIComponent(avatarId)}`,
        {
            method: 'POST',
        }
    );

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update avatar info.');
    }

    return response.json();
}

/**
 * Updates the using avatars
 */
export async function updateUsingItems(userId: string, ids: [string]) {
    console.log('ids', JSON.stringify({
        'ids': ids
    }))
    const response = await fetch(
        `${API_ENDPOINT}/user/${userId}/update-items`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                'ids': ids
            })
        }
    );

    if (!response.ok) {
        throw new Error('Failed to update using items info.');
    }

    return response;
}