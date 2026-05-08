import request from "@/utils/request";

//分页查询日志
export const queryPageApi = (page, pageSize) => {
    return request.get(`/log/page?page=${page}&pageSize=${pageSize}`);
}
