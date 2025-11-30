import context from "./context"



const getSkill=()=>{
  return context.get(`/skill`)
}
const addSkill=(data)=>{
    return context.post('/skill',data)
}
const updateSkill = (id, data) => {
  return context.patch(`/skill/${id}`, data);
};
const deleteSkill=(id)=>
{
    return context.delete(`/skill/${id}`)
}
export default{getSkill,addSkill,updateSkill,deleteSkill}