// Notification clicks only. Never cache patient records or replace an open form.
self.addEventListener('notificationclick', (event) => {
  if (event.notification.tag !== 'personal-plan') return
  event.notification.close()
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    const scope = self.registration.scope
    const existing = windows.find((client) => client.url.startsWith(scope))
    if (existing) return existing.focus()
    return self.clients.openWindow(scope + (self.location.pathname.endsWith('/plan-worker.js') ? '#/reminders' : 'reminders'))
  })())
})
