import config from "../../config";

const RPM_ENDPOINT = config.RPM_ENDPOINT;
const RPM_SUBDOMAIN = config.RPM_SUBDOMAIN;
const RPM_APP_ENDPOINT = config.RPM_APP_ENDPOINT;
const RPM_MODELS_ENDPOINT = config.RPM_MODELS_ENDPOINT;

const TEMPLATES_ENDPOINT = `${RPM_ENDPOINT}/v2/avatars/templates`;
const CREATE_USER_ENDPOINT_RPM = `${RPM_APP_ENDPOINT}/api/users`;
const SAVE_AVATAR_PERMANENTLY_ENDPOINT = `${RPM_ENDPOINT}/v2/avatars`;

/**
 * Registers an anonymous user.
 */
export async function registerUserRPM(token: string) {
    const response = await fetch(CREATE_USER_ENDPOINT_RPM, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to register user on RPM.');
    }

    return await response.json();
}

/**
 * Fetches avatar templates based on the provided token.
 */
export async function fetchAvatarTemplates(token: string) {
    const response = await fetch(TEMPLATES_ENDPOINT, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch avatar templates.');
    }

    return response.json();
}

/**
 * Assigns an avatar template to the user.
 */
export async function assignAvatarTemplate(token: string, avatarId: string) {
    const response = await fetch(`${TEMPLATES_ENDPOINT}/${avatarId}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            data: {
                partner: `${RPM_SUBDOMAIN}`,
                bodyType: 'fullbody',
            },
        }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to assign avatar template.');
    }

    return response.json();
}

/**
 * Saves draft Avatar permanently.
 */
export async function saveAvatarPermanently(token: string, avatarId: string) {
    const response = await fetch(`${SAVE_AVATAR_PERMANENTLY_ENDPOINT}/${avatarId}`, {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        }
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save avatar permanently.');
    }

    return response.json();
}

/**
 * Fetches avatar full body PNG image.
 */
export function fetchAvatarFullBodyImage(avatarId: string) {
    return `${RPM_MODELS_ENDPOINT}/${avatarId}.png?camera=fullbody&expression=happy&pose=thumbs-up`;
}