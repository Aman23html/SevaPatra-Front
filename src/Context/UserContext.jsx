import React, { createContext, useContext, useEffect, useState } from 'react'
export const userDataContext = createContext()
import { authDataContext } from './AuthContext'
import axios from 'axios'

function UserContext({ children }) {
    let { serverUrl } = useContext(authDataContext)
    let [userData, setUserData] = useState(null)
    let [loading, setLoading] = useState(true) // ✅ add this

    const getCurrentUser = async () => {
        try {
            let result = await axios.get(
                serverUrl + "/api/user/currentuser",
                { withCredentials: true }
            )
            setUserData(result.data)
        } catch (error) {
            console.log("🔥 CURRENT USER ERROR:", error.response?.data || error.message);
    setUserData(null)
        } finally {
            setLoading(false) // ✅ important
        }
    }

    useEffect(() => {
        getCurrentUser() // ✅ only here
    }, [])

    let value = {
        userData,
        setUserData,
        loading, // ✅ expose loading
        getCurrentUser
    }

    return (
        <userDataContext.Provider value={value}>
            {children}
        </userDataContext.Provider>
    )
}

export default UserContext