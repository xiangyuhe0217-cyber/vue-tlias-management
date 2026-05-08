import request from "@/utils/request";

//统计员工职位人数
export const getEmpJobDataApi = () => {
    return request.get('/report/empJobData');
}

//统计员工性别数据
export const getEmpGenderDataApi = () => {
    return request.get('/report/empGenderData');
}

//统计学员学历信息
export const getStudentDegreeDataApi = () => {
    return request.get('/report/studentDegreeData');
}

//统计班级人数信息
export const getStudentCountDataApi = () => {
    return request.get('/report/studentCountData');
}
