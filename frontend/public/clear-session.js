// Force clear old invalid tokens on app load
localStorage.removeItem('token')
localStorage.removeItem('user')
console.log('Session cleared - please login again')
