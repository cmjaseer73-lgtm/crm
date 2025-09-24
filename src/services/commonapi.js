import axios from "axios"

 const commonAPI=async(http,url,Data,reqHeader)=>{
    const configuration={
        method:http,
        url:url,
        data:Data,
        headers:reqHeader?reqHeader:{"Content-Type":"application/json"}
    }

    return await axios(configuration).then(res=>{
        return res

    }).catch(err=>{
        return err
    })
}
export  default commonAPI