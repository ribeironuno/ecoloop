import React, {useState} from 'react';
import {Button, Input, Layout, Spinner, Text} from '@ui-kitten/components';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Dimensions, Image, ImageBackground, Platform, StyleSheet, UIManager, View} from 'react-native';
import config from "../../../config";
import {saveCredentialsToDatabase} from '../../database/database';

if (Platform.OS === 'android') {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const API_ENDPOINT = config.API_ENDPOINT;
const RPM_APP_ENDPOINT = config.RPM_APP_ENDPOINT;
const CREATE_USER_ENDPOINT_API = `${API_ENDPOINT}/user/create`
const CREATE_USER_ENDPOINT_RPM = `${RPM_APP_ENDPOINT}/api/users`

const screenWidth = Dimensions.get('window').width;

function RegisterScreen({navigation}: NativeStackScreenProps<any>) {
    const [userName, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleDoneButton = async () => {
        if (userName && email && password) {
            setLoading(true)

            try {
                const apiRegisterResponse = await fetch(
                    `${CREATE_USER_ENDPOINT_API}?username=${encodeURIComponent(userName)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
                    {
                        method: 'POST',
                    }
                );

                if (!apiRegisterResponse.ok) {
                    const errorData = await apiRegisterResponse.json();
                    alert(`Erro: ${errorData.message || 'Algo correu mal...'}`);
                    setLoading(false);
                    return;
                }

                const registerData = await apiRegisterResponse.json();

                ////////////////////////////////////////////////////////////////////////////////////////////////////////

                const rpmRegisterResponse = await fetch(CREATE_USER_ENDPOINT_RPM, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${registerData.token}`,
                        'Content-Type': 'application/json'
                    },
                });

                if (!rpmRegisterResponse.ok) {
                    const errorData = await rpmRegisterResponse.json();
                    alert(`Erro ao obter dados adicionais: ${errorData.message || 'Algo correu mal...'}`);
                    setLoading(false);
                    return;
                }

                const rpmRegisterData = await rpmRegisterResponse.json();

                ////////////////////////////////////////////////////////////////////////////////////////////////////////

                await saveCredentialsToDatabase(rpmRegisterData.data.token, registerData.id)
                setLoading(false);
                setUsername('');
                setEmail('');
                setPassword('');
                navigation.navigate('AvatarSelectionScreen');

            } catch (error) {
                alert(`Erro de rede: ${error.message}`);
            }
        } else {
            alert('Por favor, insira um nome de utilizador, um email e uma password!');
        }
    };

    return (
        <ImageBackground
            source={require("../../images/recycling_bg.png")}
            style={styles.container}
        >
            <View style={styles.bannerContainer}>
                <Image
                    source={require('../../images/banner.png')}
                    style={styles.bannerImage}
                    resizeMode="cover"
                />
            </View>

            <Layout style={styles.container}>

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
                        <Text style={styles.registerText}>Registo</Text>
                        <Input
                            label="Nome de utilizador"
                            placeholder="Introduza o nome de utilizador"
                            value={userName}
                            onChangeText={setUsername}
                            style={styles.input}
                        />
                        <Input
                            label="Email"
                            placeholder="Introduza o email"
                            value={email}
                            onChangeText={setEmail}
                            style={styles.input}
                        />
                        <Input
                            label="Palavra-passe"
                            placeholder="Introduza a palavra-passe"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            style={styles.input}
                        />

                        <Button onPress={handleDoneButton} style={styles.button}>
                            Feito!
                        </Button>
                    </>
                )}
            </Layout>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: 'transparent',
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    bannerContainer: {
        position: 'relative',
        width: screenWidth,
        height: 300,
        marginBottom: 20,
    },
    bannerImage: {
        width: '100%',
        height: '100%',
    },
    registerText: {
        fontSize: 50,
        marginTop: 40,
        marginBottom: 20,
    },
    input: {
        marginBottom: 15,
        width: '100%',
    },
    button: {
        marginTop: 20,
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

export default RegisterScreen;