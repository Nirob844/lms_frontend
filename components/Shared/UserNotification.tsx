import React from 'react'
import Notifications from './Notifications'

interface MainNotificationProps {
    isOpen?: boolean;
    onClose?: () => void;
    isDropdown?: boolean;
}

export default function UserNotification(props: MainNotificationProps) {
    return <Notifications {...props} />
}
