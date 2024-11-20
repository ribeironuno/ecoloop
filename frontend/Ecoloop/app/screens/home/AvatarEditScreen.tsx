import React, {useEffect, useState} from 'react';
import {Button, Layout, Text} from '@ui-kitten/components';
import {ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, TouchableOpacity, View,} from 'react-native';
import BackgroundContainer from "../../common/BackgroundContainer";
import config from "../../../config";
import {fetchUserData} from "../../services/UserApi";
import {useIsFocused, useNavigation} from "@react-navigation/native";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faSave, faXmark} from "@fortawesome/free-solid-svg-icons";
import {patchUserOutfit, saveAvatar} from "../../services/RPMApi";
import {getTokenFromDatabase, getUserIdFromDatabase} from '../../database/database';

const API_ENDPOINT = config.API_ENDPOINT;

const CloseIcon = ({color}) => <FontAwesomeIcon icon={faXmark} size={25} color={color}/>;
const SaveIcon = ({color}) => <FontAwesomeIcon icon={faSave} size={25} color={color}/>;

function AvatarEditScreen() {
  const navigation = useNavigation();
  const [totalAssets, setTotalAssets] = useState([]);
  const [selectedAssets, setSelectedAssets] = useState({});
  const [templateId, setTemplateId] = useState("673e32244d9ca38c32eb6a5b");
  const [token, setToken] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc0Fub255bW91cyI6dHJ1ZSwidXNlcklkIjoiNjczZTMyMjBmMjQ1NTk0ZTRmZDNmZGViIiwicGFydG5lciI6ImVjb2xvb3AtMiIsImFiaWxpdHkiOltbIm1hbmFnZSIsIkF2YXRhciIseyJ1c2VySWQiOiI2NzNlMzIyMGYyNDU1OTRlNGZkM2ZkZWIifV0sWyJtYW5hZ2UiLCJVc2VyIix7Il9pZCI6IjY3M2UzMjIwZjI0NTU5NGU0ZmQzZmRlYiJ9XSxbIm1hbmFnZSIsIklkZW50aXR5Iix7InVzZXJJZCI6IjY3M2UzMjIwZjI0NTU5NGU0ZmQzZmRlYiJ9XSxbInJlYWQsZGVsZXRlIiwiV2FsbGV0Iix7InVzZXJJZCI6IjY3M2UzMjIwZjI0NTU5NGU0ZmQzZmRlYiJ9XSxbInJlYWQiLCJQYXJ0bmVyIl0sWyJjcmVhdGUiLCJPcmdhbml6YXRpb24iXSxbInVzZSIsIlRyYWNraW5nIix7Il9pZCI6eyIkaW4iOlsiNjczZDFiMDIzYzc2ZDYxNTNjMzQ2Y2MxIl19fV0sWyJyZWFkIiwiQXBwbGljYXRpb24iXSxbInJlYWQiLCJBc3NldCJdLFsidXNlIiwiQXNzZXQiLHsibG9ja2VkIjp7IiRuZSI6dHJ1ZX19XSxbInVzZSIsIkFzc2V0Iix7ImlkIjp7IiRpbiI6W119fV0sWyJ1c2UiLCJBc3NldExpc3RGaWx0ZXIiLHsicXVlcnkuZmlsdGVyVXNlcklkIjoiNjczZTMyMjBmMjQ1NTk0ZTRmZDNmZGViIn1dLFsidXNlIiwiQXNzZXQiLHsiZ3JvdXBzLmlkIjp7IiRpbiI6W119fV0sWyJwb3N0IiwiV2ViaG9va0V2ZW50Iix7InJvdXRpbmdLZXkiOiJzdHVkaW8tdWkudjEuZ2V0dGluZy1zdGFydGVkLmNvbXBsZXRlZCJ9XSxbInBvc3QiLCJXZWJob29rRXZlbnQiLHsicm91dGluZ0tleSI6InN0dWRpby11aS52MS5hZGQtYXBwbGljYXRpb24uY29tcGxldGVkIn1dLFsicmVhZCIsIkNhbXBhaWduIiwwLDAsImlkLG5hbWUsYmFkZ2VJY29uVXJsLGNyZWF0ZWRBdCx1cGRhdGVkQXQiXSxbInJlYWQiLCJBc3NldCIsMCwxLCJtb2RlbFVybCxuZnRJZCxtb2RlbFZlcnNpb25zIl0sWyJyZWFkIiwiQXBwbGljYXRpb24iLDAsMSwiYWJzeW50aEtleSJdXSwiaWF0IjoxNzMyMTI5MzEyfQ.36e40Z4Vh68K9D6RWWye7mWhbXDh8jGJPNeybKbZjT0");
  const [userId, setUserId] = useState("6737a9caa26a6418b970f764");
  const [loading, setLoading] = useState(true);
  const isFocused = useIsFocused();

  useEffect(() => {
    const initializeData = async () => {
      setLoading(true);
      try {
        const user = await fetchUserData('6737a9caa26a6418b970f764');
        const allIds = [...user.availableAssets, ...user.usingAssets];
        const body = JSON.stringify({ids: allIds});

        const response = await fetch(`${API_ENDPOINT}/avatar/getByList`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body,
        });

        const [token, userId] = await Promise.all([
          getTokenFromDatabase(),
          getUserIdFromDatabase()
        ]);

        if (token) {
          console.log('Token found:', token);
          //setToken(token);
        } else {
          setLoading(false);
          console.warn("No token found");
        }

        if (userId) {
          console.log('User ID found:', userId);
          // setUserId(userId);
        } else {
          setLoading(false);
          console.warn("No user found");
        }

        if (response.ok) {
          const assets = await response.json();
          setTotalAssets(assets);

          const initialSelected = {};
          user.usingAssets.forEach((id) => {
            const asset = assets.find((item) => item.id === id);
            if (asset) initialSelected[asset.type] = id;
          });
          setSelectedAssets(initialSelected);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (isFocused) initializeData();
  }, [isFocused]);

  const categorizedAssets = totalAssets.reduce((categories, asset) => {
    const type = asset.type;
    if (!categories[type]) categories[type] = [];
    categories[type].push(asset);
    return categories;
  }, {});

  const allTypes = [
    "hair", "headwear", "facemask", "glasses", "top", "bottom", "outfit", "footwear",
  ];

  allTypes.forEach((type) => {
    if (!categorizedAssets[type]) categorizedAssets[type] = [];
  });

  const handleSelectAsset = (type, assetId) => {
    setSelectedAssets((prev) => ({...prev, [type]: assetId}));
  };

  const handleApply = async () => {
    try {
      console.log('Selected Assets:', selectedAssets);
      setLoading(true);

      await patchUserOutfit(templateId, selectedAssets, token);
      console.log("patched");

      await saveAvatar(templateId, token);
      console.log("saved");

      navigation.navigate("AvatarScreen");
    } catch (error) {
      console.error('Error applying assets:', error);
      alert('Failed to apply assets. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    console.log('Selected Assets:', selectedAssets);
    alert('Assets applied successfully!');
  };

  const renderCarousel = (type, assets) => (
    <View key={type} style={styles.carouselSection}>
      <Text style={styles.carouselTitle}>{printType(type)}</Text>
      {assets.length === 0 ? (
        <Text style={styles.emptyMessage}>Sem artigos desbloquados ainda</Text>
      ) : (
        <FlatList
          data={assets}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({item}) => (
            <TouchableOpacity
              onPress={() => handleSelectAsset(type, item.id)}
              style={[
                styles.imageContainer,
                selectedAssets[type] === item.id && styles.selectedImageContainer,
              ]}
            >
              <Image source={{uri: item.iconUrl}} style={styles.carouselImage}/>
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
        />
      )}
    </View>
  );

  return (
    <BackgroundContainer>
      <Layout style={{flex: 1, alignItems: 'center', backgroundColor: 'transparent', marginBottom: 30}}>
        <Text style={styles.headerText}>Customiza o teu avatar</Text>
        <View style={styles.buttonContainer}>
          <Button
            style={styles.rejectButton}
            accessoryLeft={() => <CloseIcon color={'rgba(255,255,255,1)'}/>}
            onPress={handleCancel}
          >
          </Button>
          <Button
            style={styles.applyButton}
            accessoryLeft={() => <SaveIcon color={'rgba(255,255,255,1)'}/>}
            onPress={handleApply}
          >
          </Button>
        </View>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={"#bab86c"}/>
            <Text style={styles.loadingText}>Estamos a realizar o processamento</Text>
            <Text style={styles.loadingText}>Aguarde por favor</Text>
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.scrollViewContent}>
            {allTypes.map((type) =>
              renderCarousel(type, categorizedAssets[type])
            )}
          </ScrollView>
        )}
      </Layout>
    </BackgroundContainer>
  );
}

function printType(val) {
  switch (val) {
    case "hair" :
      return "Cabelo";
    case "headwear" :
      return "Chapéus";
    case "facemask" :
      return "Máscaras";
    case "glasses" :
      return "Óculos";
    case "top" :
      return "Parte superior";
    case "bottom" :
      return "Parte inferior";
    case "outfit" :
      return "Outfit completo";
    case "footwear" :
      return "Calçado";
  }
}

const styles = StyleSheet.create({
  headerText: {
    fontSize: 24,
    marginTop: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '80%',
    justifyContent: 'flex-end',
  },
  applyButton: {
    marginVertical: 20,
    marginLeft: 15,
    width: '20%',
    alignSelf: 'flex-end',
    textAlign: 'right',
    borderRadius: 20,
    backgroundColor: '#046e05',
    borderColor: 'transparent',
  },
  rejectButton: {
    marginVertical: 20,
    width: '20%',
    alignSelf: 'flex-end',
    textAlign: 'right',
    borderRadius: 100,
    backgroundColor: '#af3939',
    borderColor: 'transparent',
  },
  scrollViewContent: {
    paddingBottom: 20,
    marginBottom: 90
  },
  carouselSection: {
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  carouselTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 10,
    marginLeft: 10,
    textAlign: 'left',
  },
  imageContainer: {
    marginHorizontal: 10,
    borderColor: '#c9e0b4',
    borderWidth: 3,
    backgroundColor: '#bfd5be',
    borderRadius: 35,
    shadowColor: '#e8f1e1',
    shadowRadius: 100,
    elevation: 3,
  },
  selectedImageContainer: {
    marginHorizontal: 10,
    borderColor: '#3a7a31',
    borderWidth: 3,
    backgroundColor: '#9eec9a',
    borderRadius: 35,
    shadowColor: '#294d60',
    shadowRadius: 100,
    elevation: 3,
  },
  carouselImage: {
    width: 100,
    height: 100,
  },
  emptyMessage: {
    fontSize: 20,
    fontWeight: '700',
    borderColor: '#151515',
    fontStyle: 'italic',
    color: '#151515',
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 10
  },
  loadingText: {
    fontSize: 20,
    fontWeight: '700',
    borderColor: '#151515',
    fontStyle: 'italic',
    color: '#151515',
    textAlign: 'center',
    marginTop: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AvatarEditScreen;