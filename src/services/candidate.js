import context from "./context"



const getCandidateId=(id)=>{
  return context.get(`/candidate/${id}`)
}
const updateCandidate=(id,data)=>
{
  return context.get(`/candidate/${id}`,data)

}
export default{getCandidateId,updateCandidate}