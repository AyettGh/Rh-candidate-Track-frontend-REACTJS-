import context from "./context"



const getExperience=()=>{
  return context.get(`/experience`)
}
const addExperience=(data)=>{
    return context.post('/experience',data)
}
const updateExperience = (id, data) => {
  return context.patch(`/experience/${id}`, data);
};
const deleteExperience=(id)=>
{
    return context.delete(`/experience/${id}`)
}
export default{getExperience,addExperience,updateExperience,deleteExperience}