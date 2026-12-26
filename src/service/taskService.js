import { apiRequest }  from "./api";

export async function createTask(taskData) {
    return apiRequest("/tasks/task", {
        method: "POST",
        body: JSON.stringify(taskData)
    });
}

export async function acceptTask(taskId){
    const response = await apiRequest(`/tasks/accepted_Task/${taskId}/accepted`, {
        method: "POST",
    });

    return response;
}

export async function getAvaliableTasks() {
    const response = await apiRequest("/tasks/getTasks", {
        method: "GET",
    });
    
    return response;
}

export async function getMyTasks(){
    const response = await apiRequest("/tasks/getMyTasks", {
        method: "GET",
    });

    console.log(response);
    return response;
}