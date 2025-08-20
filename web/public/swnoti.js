self.addEventListener("notificationclick", (event) => {
    console.log(event)
    let openWindowPath = `${event.notification.data.localePath}?noti=${event.notification.data.noticeId}`;
    console.log(openWindowPath)
    clients.openWindow(openWindowPath);
});