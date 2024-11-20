import React, {useState} from 'react';
import {Button, Input, Layout, Spinner, Text} from '@ui-kitten/components';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Dimensions, Image, ImageBackground, Platform, StyleSheet, UIManager, View} from 'react-native';
import {saveTokenToDatabase, saveUserIdToDatabase} from '../../database/database';
import {registerUserAPI} from '../../services/apiService';
import {registerUserRPM} from '../../services/rpmService';

if (Platform.OS === 'android') {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const screenWidth = Dimensions.get('window').width;

function RegisterScreen({navigation}: NativeStackScreenProps<any>) {
    const [userName, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleDoneButton = async () => {
        if (userName && email && password) {
            setLoading(true);

            try {
                const registerData = await registerUserAPI(userName, email, password);
                const rpmRegisterData = await registerUserRPM(registerData.token);

                await saveTokenToDatabase(rpmRegisterData.data.token);
                await saveUserIdToDatabase(registerData.id);

                console.log('Saving token:', rpmRegisterData.data.token);
                console.log('Saving user ID:', registerData.id);

                // Reset state and navigate
                setLoading(false);
                setUsername('');
                setEmail('');
                setPassword('');
                navigation.navigate('AvatarSelectionScreen');
            } catch (error) {
                alert(`Erro: ${error.message}`);
                setLoading(false);
            }
        } else {
            alert('Por favor, insira um nome de utilizador, um email e uma password!');
        }
    };

    return (
        <ImageBackground
            source={require('../../images/recycling_bg.png')}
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
                        <Spinner size="large" status="basic" style={styles.greenSpinner}/>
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
