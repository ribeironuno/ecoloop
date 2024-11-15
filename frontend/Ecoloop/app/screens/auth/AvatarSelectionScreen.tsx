import React, {useEffect, useState} from 'react';
import {Button, Layout, Spinner, Text} from '@ui-kitten/components';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
    Dimensions,
    FlatList,
    Image,
    LayoutAnimation,
    Platform,
    StyleSheet,
    TouchableOpacity,
    UIManager,
    View
} from 'react-native';
import BackgroundContainer from "../../common/BackgroundContainer";
import config from "../../../config";
import {getTokenFromDatabase, getUserIdFromDatabase} from '../../database/database';

if (Platform.OS === 'android') {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const RPM_ENDPOINT = config.RPM_ENDPOINT;
const API_ENDPOINT = config.API_ENDPOINT;
const TEMPLATES_ENDPOINT = `${RPM_ENDPOINT}/v2/avatars/templates`
const ADD_AVATAR_INFO_ENDPOINT = `${API_ENDPOINT}/user/addAvatarInfo`

function AvatarSelectionScreen({navigation}: NativeStackScreenProps<any>) {
    const [avatarTemplates, setAvatarTemplates] = useState([]);
    const [selectedAvatarId, setSelectedAvatarId] = useState(null);
    const [selectedGender, setSelectedGender] = useState('male');
    const [loading, setLoading] = useState(true);
    const [rpmToken, setRpmToken] = useState('');
    const [userId, setUserId] = useState('');

    useEffect(() => {
        setLoading(true);

        const fetchUserInfo = async () => {
            try {
                const [token, userId] = await Promise.all([
                    getTokenFromDatabase(),
                    getUserIdFromDatabase()
                ]);

                if (token) {
                    console.log('Token found:', token);
                    setRpmToken(token);
                    fetchTemplates(token);
                } else {
                    setLoading(false);
                    console.warn("No token found");
                }

                if (userId) {
                    console.log('User ID found:', userId);
                    setUserId(userId);
                } else {
                    setLoading(false);
                    console.warn("No user found");
                }

            } catch (error) {
                console.error('Error fetching user info:', error);
            }
        };

        const fetchTemplates = async (token) => {
            try {
                const response = await fetch(TEMPLATES_ENDPOINT, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    alert(`Erro: ${errorData.message || 'Algo correu mal...'}`);
                    return;
                }

                const data = await response.json();

                ////////////////////////////////////////////////////////////////////////////////////////////////////////

                const randomizeTemplates = data.data.filter(template => template.usageType === 'randomize');
                setAvatarTemplates(randomizeTemplates);
            } catch (error) {
                console.error('Error fetching avatar templates:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserInfo();
    }, []);


    const handleRegister = async () => {
        if (selectedAvatarId) {
            setLoading(true);

            try {
                const rpmResponse = await fetch(`${TEMPLATES_ENDPOINT}/${selectedAvatarId}`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${rpmToken}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        "data": {
                            partner: 'ecoloop-w8czp9',
                            bodyType: 'fullbody'
                        }
                    }),
                });

                if (!rpmResponse.ok) {
                    const errorData = await rpmResponse.json();
                    alert(`Erro: ${errorData.message || 'Não foi possível atribuir template ao utilizador'}`);
                    setLoading(false);
                    return;
                }

                const rpmData = await rpmResponse.json();

                ////////////////////////////////////////////////////////////////////////////////////////////////////////

                const addAvatarInfoResponse = await fetch(
                    `${ADD_AVATAR_INFO_ENDPOINT}?userId=${encodeURIComponent(userId)}&token=${encodeURIComponent(rpmToken)}&avatarId=${encodeURIComponent(rpmData.data.id)}`, {
                    method: 'POST',
                });

                if (!addAvatarInfoResponse.ok) {
                    const errorData = await addAvatarInfoResponse.json();
                    alert(`Erro ao obter dados adicionais: ${errorData.message || 'Algo correu mal...'}`);
                    return;
                }

                const addAvatarInfoData = await addAvatarInfoResponse.json();

                ////////////////////////////////////////////////////////////////////////////////////////////////////////

                console.log('Avatar Info:', addAvatarInfoData);
                setLoading(false);
                navigation.navigate('BottomTabNavigation');

            } catch (error) {
                console.error('Error assigning template to user:', error);
                alert('Erro ao atribuir template ao utilizador. Tente novamente.');
                setLoading(false);
            }
        } else {
            alert('Por favor, escolha um avatar!');
        }
    };


    const handleSelectAvatar = (id) => {
        setSelectedAvatarId(id);
    };

    const handleGenderSelect = (gender) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setSelectedGender(gender);
    };

    const filteredAvatars = avatarTemplates.filter(template => template.gender === selectedGender);

    const screenWidth = Dimensions.get('window').width;
    const itemWidth = screenWidth / 4 - 20;

    return (
        <BackgroundContainer>
            <Layout style={{flex: 1, alignItems: 'center', backgroundColor: 'transparent'}}>

                <Text category='h4' style={styles.welcomeText}>Escolha o seu avatar favorito!</Text>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <Spinner
                            size='large'
                            status='basic'
                            style={styles.greenSpinner}
                        />
                    </View>
                ) : (
                    <>
                        <View style={styles.tabContainer}>
                            <Button
                                onPress={() => handleGenderSelect('male')}
                                appearance={selectedGender === 'male' ? 'filled' : 'outline'}
                                style={[styles.tabButton, selectedGender === 'male' && styles.activeTab]}
                            >
                                Homem
                            </Button>
                            <Button
                                onPress={() => handleGenderSelect('female')}
                                appearance={selectedGender === 'female' ? 'filled' : 'outline'}
                                style={[styles.tabButton, selectedGender === 'female' && styles.activeTab]}
                            >
                                Mulher
                            </Button>
                        </View>

                        <FlatList
                            data={filteredAvatars}
                            keyExtractor={(item) => item.id}
                            numColumns={4}
                            renderItem={({item}) => (
                                <TouchableOpacity
                                    onPress={() => handleSelectAvatar(item.id)}
                                    style={[styles.imageContainer, {width: itemWidth}]}
                                >
                                    <Image
                                        source={{uri: item.imageUrl}}
                                        style={[
                                            styles.avatarImage,
                                            selectedAvatarId === item.id && styles.selectedImage,
                                        ]}
                                    />
                                </TouchableOpacity>
                            )}
                            contentContainerStyle={styles.gridContainer}
                        />

                        <Button onPress={handleRegister} style={styles.registerButton}>
                            Escolher!
                        </Button>
                    </>
                )}

            </Layout>
        </BackgroundContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        resizeMode: 'cover',
        justifyContent: 'center',
    },
    welcomeText: {
        fontSize: 20,
        marginTop: 50,
        marginBottom: 20,
    },
    gridContainer: {
        padding: 20,
        alignItems: 'center',
    },
    imageContainer: {
        alignItems: 'center',
        margin: 5,
    },
    avatarImage: {
        width: '100%',
        height: 144,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedImage: {
        borderColor: 'green',
    },
    tabContainer: {
        flexDirection: 'row',
        width: '100%',
        marginVertical: 10,
    },
    tabButton: {
        flex: 1,
        borderRadius: 0,
        marginHorizontal: 0,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: '#007bff',
    },
    registerButton: {
        marginBottom: 100,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'transparent',
    },
    greenSpinner: {
        borderColor: 'green',
    },
});

export default AvatarSelectionScreen;