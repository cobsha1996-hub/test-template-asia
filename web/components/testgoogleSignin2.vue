<template>
    <div class="bg-white">
        <GoogleSignInButton :client_id="clientId" @success="handleLoginSuccess" @error="handleLoginError" />
    </div>
</template>

<script setup>

// Define the client ID (replace with your own Google Client ID)
const clientId = '980301861426-u0mm8gag1koepp7t6l1a1vjnih7lk542.apps.googleusercontent.com';

// Handle login success
const handleLoginSuccess = async (response) => {
    if (response?.credential) {
        // Send the credential to the server
        const res = await $fetch('/api/setgg',{
            method: 'POST',
            query: {
                cred: response.credential
            }
        })
        navigateTo('/')
    }
    else {
        console.log('Error');
    }
    // setCookie('googleAccessToken', response.credential);
    // document.cookie = `googleChocolateCookie=${response.credential}`


    // Handle  successful login response here
};

// Handle login error
const handleLoginError = (error) => {
};
</script>