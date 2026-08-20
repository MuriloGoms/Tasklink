import { apiRequest }  from "./api";

export async function createTask(taskData) {
    return apiRequest("/mission/task", {
        method: "POST",
        body: JSON.stringify(taskData)
    });
}