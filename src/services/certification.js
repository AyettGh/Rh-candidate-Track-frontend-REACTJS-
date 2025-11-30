import context from "./context"



const getCertification=()=>{
  return context.get(`/certification`)
}
const addCertification=(data)=>{
    return context.post('/certification',data)
}
const updateCertification = (id, data) => {
  return context.patch(`/certification/${id}`, data);
};
const deleteCertification=(id)=>
{
    return context.delete(`/certification/${id}`)
}
export default{getCertification,addCertification,updateCertification,deleteCertification}