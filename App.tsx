import { StatusBar } from 'expo-status-bar';
import { Alert, Platform, StyleSheet, Text, Vibration, View } from 'react-native';
import * as Notifications from 'expo-notifications'
import { useEffect, useRef, useState } from 'react';

export default function App() {

  const notificationListener = useRef<Notifications.EventSubscription>()
  const responseListener = useRef<Notifications.EventSubscription>()
  const [permissionGranted, setPermissionGranted] = useState(false)

  async function setupNotifications() {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowList: true,
      })
    })

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Default Notifications',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
      })
    }
  }

  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync()
      setPermissionGranted(status === 'granted')
      if (permissionGranted) Alert.alert("Permissão negada", "Para utilizar este app, você precisa permitir as notificações")
    })
    setupNotifications()
    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      console.log("Notificação recebida: ", notification);
    })

    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log("Usuário tocou na notificação: ", response);
    })

    return () => {
      notificationListener.current?.remove()
      responseListener.current?.remove()
    }
  }, [])
  
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
