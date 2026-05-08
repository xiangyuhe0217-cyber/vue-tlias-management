import request from "@/utils/request";

//条件分页查询班级
export const queryPageApi = (name, begin, end, page, pageSize) => {
    return request.get(`/clazzs?name=${name}&begin=${begin}&end=${end}&page=${page}&pageSize=${pageSize}`);
}

//查询所有班级
export const queryAllApi = () => {
    return request.get('/clazzs/list');
}

//根据id查询班级
export const queryByIdApi = (id) => {
    return request.get(`/clazzs/${id}`);
}

//新增班级
export const addApi = (clazz) => {
    return request.post('/clazzs', clazz);
}

//修改班级
export const updateApi = (clazz) => {
    return request.put('/clazzs', clazz);
}

//删除班级
export const deleteApi = (id) => {
    return request.delete(`/clazzs/${id}`);
}
