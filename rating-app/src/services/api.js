const logout=()=>{
    localStorage.removeItem('token')
    localStorage.removeItem('id')
    localStorage.removeItem('role')
    window.location.href="/login"
}

export default logout;