import { useParams } from "react-router-dom"
import context from "./context"

const createCandidature=(data)=>{
  return context.post(`/candidature`,data)
}
const getCandidature=()=>{
  return context.get('/canidature')
}

const getCandidatureByCandidateId=(id)=>{
  return context.get(`/candidature/by_candidate/${id}`)
}
export default{createCandidature,getCandidatureByCandidateId,getCandidature}