import request from "@/utils/request"

export const useRegisterService = ({username, password, repassword}) => {
  return request.post('/api/reg', {username, password, repassword}) 
}
export const useLoginService = ({username, password}) => {
  return request.post('/api/login', {username, password})
}
export const userGetInfoService = () => {
  return request.get('/my/userinfo')
}
export const userUpdateInfoService = ({ id, nickname, email }) =>
  request.put('/my/userinfo', { id, nickname, email })
export const userUpdateAvatarService = (avatar) => 
  request.patch('/my/update/avatar', { avatar })
export const userUpdatePasswordService = ({ old_pwd, new_pwd, re_pwd }) =>
  request.patch('/my/updatepwd', { old_pwd, new_pwd, re_pwd })