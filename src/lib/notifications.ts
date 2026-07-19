export async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        console.log('This browser does not support desktop notification')
        return false
    }

    let permission = Notification.permission

    if (permission === 'default') {
        permission = await Notification.requestPermission()
    }

    return permission === 'granted'
}

export function sendNotification(title: string, options?: NotificationOptions) {
    if (Notification.permission === 'granted') {
        new Notification(title, options)
    }
}

export function scheduleLocalNotification(title: string, body: string, delayMs: number) {
    if (Notification.permission !== 'granted') return

    setTimeout(() => {
        sendNotification(title, {
            body,
            icon: '/favicon.ico' // Assuming vite default favicon
        })
    }, delayMs)
}

// Demo function for Onboarding/Settings
export async function enableNotifications() {
    const granted = await requestNotificationPermission()
    if (granted) {
        sendNotification('Notifications Enabled', {
            body: 'You will now receive workout reminders!'
        })
    }
    return granted
}
