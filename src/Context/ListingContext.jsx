import React, { createContext, useContext, useEffect, useState } from 'react'
import { authDataContext } from './AuthContext'
import axios from "axios";

export const listingDataContext= createContext()

function ListingContext({children}) {
    // let {title, setTitle} =useState("")
    // let {description, setDescription}=useState('')
    // let {date, setDate} = useState("")
    // let {frontEndImage1, setFrontEndImage1} = useState(null)
    // let {frontEndImage2, setFrontEndImage2} = useState(null)
    // let {frontEndImage3, setFrontEndImage3} = useState(null)
    // let {frontEndImage4, setFrontEndImage4} = useState(null)
    // let {frontEndImage5, setFrontEndImage5} = useState(null)
    // let {backEndImage1, setBackEndImage1} = useState(null)
    // let {backEndImage2, setBackEndImage2} = useState(null)
    // let {backEndImage3, setBackEndImage3} = useState(null)
    // let {backEndImage4, setBackEndImage4} = useState(null)
    // let {backEndImage5, setBackEndImage5} = useState(null)
    // let {serverUrl} =useContext(authDataContext)

    let [title, setTitle] = useState("")
let [description, setDescription] = useState("")
let [date, setDate] = useState("")

let [frontEndImage1, setFrontEndImage1] = useState(null)
let [frontEndImage2, setFrontEndImage2] = useState(null)
let [frontEndImage3, setFrontEndImage3] = useState(null)
let [frontEndImage4, setFrontEndImage4] = useState(null)
let [frontEndImage5, setFrontEndImage5] = useState(null)

let [backEndImage1, setBackEndImage1] = useState(null)
let [backEndImage2, setBackEndImage2] = useState(null)
let [backEndImage3, setBackEndImage3] = useState(null)
let [backEndImage4, setBackEndImage4] = useState(null)
let [backEndImage5, setBackEndImage5] = useState(null)
let [listingData, setlistingData] = useState([])
let {serverUrl} =useContext(authDataContext)

   

    const handleAddListing = async()=>{
        try {
             let formData= new FormData()
    formData.append('title', title);
    formData.append('description', description);
    formData.append('date', date);
    formData.append('image1', backEndImage1)
    formData.append('image2', backEndImage2)
    formData.append('image3', backEndImage3)
    formData.append('image4', backEndImage4)    
    formData.append('image5', backEndImage5)

    const result = await axios.post(serverUrl + "/api/listing/add" , formData, {withCredentials: true})


    console.log(result)
        } catch (error) {
            console.log(error)
        }

    }

     const getListing = async()=>{
        try {
            let result = await axios.get(serverUrl + "/api/listing/get", {withCredentials: true})
            console.log(result)
            setlistingData(result.data)

        } catch (error) {
            console.log(error)
            
        }
    }

    useEffect(()=>{
        getListing()
    },[])

    let value={
        title,setTitle,
        description, setDescription,
        date,setDate,
        frontEndImage1, setFrontEndImage1,
         frontEndImage2, setFrontEndImage2,
          frontEndImage3, setFrontEndImage3,
          frontEndImage4, setFrontEndImage4,
          frontEndImage5, setFrontEndImage5,
           backEndImage1, setBackEndImage1,
           backEndImage2, setBackEndImage2,
           backEndImage3, setBackEndImage3,
           backEndImage4, setBackEndImage4,
           backEndImage5, setBackEndImage5,
           listingData, setlistingData,
           handleAddListing, getListing


    }


   




  return (
    <listingDataContext.Provider value={value}>
        {children}
    </listingDataContext.Provider>
  )
}

export default ListingContext
