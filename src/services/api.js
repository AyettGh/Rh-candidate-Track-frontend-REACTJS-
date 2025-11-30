import { useParams } from "react-router-dom"
import context from "./context"

const getOffer= () =>{
    return context.get(`/offer`)
}

const getCategory= () =>{
    return context.get(`/category`)
}

const getOfferById = (id) => {
  return context.get(`/offer/${id}`); 
};

const Login=(data)=>{
  return context.post(`/auth/signin`,data)
}
const Register=(data)=>{
  return context.post(`/candidate`,data)
}
const Forget=(data)=>{
  return context.post(`/auth/forgetPassword`,data)
}
const Reset=(token,newPassword)=>{
  return context.post(`/auth/reset/${token}`,newPassword)
}
const GetCategoryById=(id)=>{
  return context.get(`/category/${id}`)
}
const addEducation=(data)=>{
    return context.post('/education',data)
}

export default{getOffer , getCategory,getOfferById,Login,Register,Forget,Reset,GetCategoryById , addEducation}