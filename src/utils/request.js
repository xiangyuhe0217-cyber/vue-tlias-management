import axios from 'axios'
import {ElMessage} from 'element-plus'
import router from '@/router'
//创建axios实例
const request =axios.create({
        baseURL:'/api',
        timeout:60000
})

//axios 的请求 request 拦截器
request.interceptors.request.use(
    (config) => {//成功回调
    const loginUser = JSON.parse(localStorage.getItem('loginUser'));
    if(loginUser&&loginUser.token){
        config.headers.token=loginUser.token;
    }
    return config
    },

    (error) => {
    return Promise.reject(error)
    }
)

//axios 的响应 response 拦截器 
request.interceptors.response.use(
    (response) => {
    return response.data
    },
    (error)=>{
    if(error.response.status===401){
        //提示信息
        ElMessage.error('登录过期，请重新登录');
        //跳转到登录页面
        router.push('/login');
    }else{
        ElMessage.error('接口访问失败');
    }
    return Promise.reject(error)
    }
)
export default request
