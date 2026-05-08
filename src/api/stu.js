import request from "@/utils/request";

//条件分页查询学员
export const queryPageApi = (name, degree, clazzId, page, pageSize) => {
    return request.get(`/students?name=${name}&degree=${degree}&clazzId=${clazzId}&page=${page}&pageSize=${pageSize}`);
}

//根据id查询学员
export const queryByIdApi = (id) => {
    return request.get(`/students/${id}`);
}

//新增学员
export const addApi = (stu) => {
    return request.post('/students', stu);
}

//修改学员
export const updateApi = (stu) => {
    return request.put('/students', stu);
}

//删除学员
export const deleteApi = (ids) => {
    return request.delete(`/students/${ids}`);
}

//违纪处理
export const violationApi = (id, score) => {
    return request.put(`/students/violation/${id}/${score}`);
}
