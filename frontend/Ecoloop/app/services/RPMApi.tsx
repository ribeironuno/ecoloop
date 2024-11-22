import config from "../../config";
import axios from "axios";

const RPM_API_ENDPOINT = config.RPM_ENDPOINT;

export const patchUserOutfit = async (templateId, newAssets, token) => {
  try {
    // console.log(`${RPM_API_ENDPOINT}/v2/avatars/${templateId}`)
    // console.log( {data: {assets: newAssets}})
    // console.log(  {headers: {Authorization: `Bearer ${token}`}})
    const response = await axios.patch(
      `${RPM_API_ENDPOINT}/v2/avatars/${templateId}`,
      {data: {assets: newAssets}},
      {headers: {Authorization: `Bearer ${token}`}}
    );
    return response.data;
  } catch (error) {
    console.error('Error patching user avatar:', error);
    throw error;
  }
};

export const saveAvatar = async (templateId, token) => {
  try {
    const response = await axios.put(
      `${RPM_API_ENDPOINT}/v2/avatars/${templateId}`,
      null,
      {headers: {Authorization: `Bearer ${token}`}}
    );
    return response.data;
  } catch (error) {
    console.error('Error saving user avatar:', error);
    throw error;
  }
};
