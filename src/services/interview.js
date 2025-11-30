import context from "./context"



const getInterviewByCandidateId=(id)=>{
  return context.get(`/interview-event/by_candidate/${id}`)
}
export default{getInterviewByCandidateId}