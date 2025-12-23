import axios from 'axios'
import { useUserStore } from '@/stores/modules/user'
import { ElMessage } from 'element-plus'
import router from '@/router'
const baseURL = 'http://big-event-vue-api-t.itheima.net'
const instance = axios.create({
    baseURL,
    timeout: 5000
})

instance.interceptors.request.use(function (config){
    const useStore = useUserStore ()
    if(useStore.token) {
      config.headers.Authorization = useStore.token
    }
    return config
}, function (error) {
    return Promise.reject(error)
})

instance.interceptors.response.use(function (res){
    if (res.data.code === 0) {
    return res
    }
    ElMessage.error(res.data.message || '服务器异常')
    return Promise.reject(res.data)
}, function (error) {
    if(error.response?.status === 401) {
      router.push('/login')
    }
    ElMessage.error(error.response.data.message || '服务器异常')
    return Promise.reject(error)
})
export default instance
export {baseURL}