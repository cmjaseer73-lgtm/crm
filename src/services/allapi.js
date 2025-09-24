import commonAPI from "./commonapi";
import serverurl from "./serverurl";
export const addUserapi=(reqbody)=>{
    return commonAPI('POST',`${serverurl}/add/users`,reqbody,'')
}
export const getUsersapi=()=>{
    return commonAPI('GET',`${serverurl}/get/users`,'','')
}

export const gettheUserInfoapi=(id)=>{
    return commonAPI('GET',`${serverurl}/get/the/user/${id}`,'','')
}

export const edittheUserInfoapi=(id,reqbody)=>{
    return commonAPI('PUT',`${serverurl}/edit/user/info/${id}`,reqbody,'')
}


export const removetheUserInfoapi=(id)=>{
    return commonAPI('DELETE',`${serverurl}/remove/user/info/${id}`,{},{})
}