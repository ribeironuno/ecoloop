import config from "../../config";
import {fetchAvatarFullBodyImage} from "./rpmService";
import {getAvatar64FromDatabase, saveAvatarBase64, getAvatarIdFromDatabase} from "../database/database"

const API_ENDPOINT = config.API_ENDPOINT;

const CREATE_USER_ENDPOINT_API = `${API_ENDPOINT}/user/create`;
const ADD_AVATAR_INFO_ENDPOINT = `${API_ENDPOINT}/user/addAvatarInfo`;

/**
 * Registers a user in the API.
 */
export async function registerUserAPI(username: string, email: string, password: string) {
  const response = await fetch(
    `${CREATE_USER_ENDPOINT_API}?username=${encodeURIComponent(username)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
    {method: 'POST'}
  );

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

/**
 * Fetches the avatar image information (URL and Base64).
 * If Base64 is not in the database, fetches it from the server, saves it, and returns the data.
 * @returns {Promise<{ url: string, base64: string }>} Object containing the image URL and its Base64 string.
 */
export async function getImageUrlAndBase64(): Promise<{ url: string; base64: string; }> {
  try {
    // Step 1: Get the avatar ID and check the database for Base64
    const avatarId = await getAvatarIdFromDatabase();
    if (!avatarId) {
      throw new Error("Avatar ID not found in database");
    }

    const baseImageUrl = fetchAvatarFullBodyImage(avatarId); // Fetch the image URL
    let base64 = await getAvatar64FromDatabase(avatarId); // Check for Base64 in the database

    if (base64) {
      // If Base64 exists, return the image info
      const url = `${baseImageUrl}?t=${new Date().getTime()}`;
      return {url, base64};
    }

    // Step 2: If Base64 is not in the database, fetch and convert the image
    const updatedImageUrl = `${baseImageUrl}?t=${new Date().getTime()}`;
    const fetchImageAsBase64 = async (url) => {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const blob = await response.blob();

      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = () => reject("Failed to convert Blob to Base64");
        reader.readAsDataURL(blob);
      });
    };

    const base64Data = await fetchImageAsBase64(updatedImageUrl);
    base64 = base64Data.split(",")[1]; // Extract the Base64 content (without the prefix)

    // Step 3: Save the Base64 to the database for future use
    await saveAvatarBase64(avatarId, base64);

    // Return the image URL and Base64 string
    return {url: updatedImageUrl, base64};
  } catch (error) {
    console.error("Error in getImageInfo:", error.message);
    throw error;
  }
}