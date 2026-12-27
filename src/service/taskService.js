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

export async function deliverMission(missionId, formData) {
    return apiRequest(`/tasks/${missionId}/delivery`, {
        method: "POST",
        body: formData,
    });
}

export async function reviewMission(missionId, { decision, message }) {
    return apiRequest(`/tasks/${missionId}/review`, {
        method: "POST",
        body: JSON.stringify({ decision, message }),
    });
}

export async function abandonMission(missionId) {
    return apiRequest(`/tasks/${missionId}/abandon`, {
        method: "POST",
    });
}
