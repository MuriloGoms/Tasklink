import { apiRequest }  from "./api";

export async function createTask(taskData) {
    return apiRequest("/mission/task", {
        method: "POST",
        body: JSON.stringify(taskData)
    });
}

export async function acceptTask(taskId){
    const response = await apiRequest(`/mission/accepted_Task/${taskId}/accepted`, {
        method: "POST",
    });

    return response;
}

export async function getAvaliableTasks() {
    const response = await apiRequest("/mission/getTasks", {
        method: "GET",
    });
    
    return response;
}

export async function getMyTasks(){
    const response = await apiRequest("/mission/getMyTasks", {
        method: "GET",
    });

    console.log(response);
    return response;
}