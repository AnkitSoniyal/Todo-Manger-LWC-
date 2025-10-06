public with sharing class TaskController {
    
    @AuraEnabled(cacheable=true)
    public static List<Task__c> getTasks(){
        try {
            return [SELECT Id, Name, Status__c 
                    FROM Task__c 
                    WHERE User__c = :UserInfo.getUserId() 
                    ORDER BY CreatedDate DESC];
        } catch (Exception e) {
            throw new AuraHandledException('Error fetching tasks: ' + e.getMessage());
        }
    }

    @AuraEnabled
    public static Task__c addTask(String taskName){
        try {
            Task__c newTask = new Task__c(
                Name = taskName, 
                Status__c = 'Pending',
                User__c = UserInfo.getUserId()
            );
            insert newTask;
            return newTask;
        } catch (Exception e) {
            throw new AuraHandledException('Error adding task: ' + e.getMessage());
        }
    }

    @AuraEnabled
    public static void updateTask(Id taskId, String status){
        try {
            Task__c taskToUpdate = [
                SELECT Id, Status__c 
                FROM Task__c 
                WHERE Id = :taskId AND User__c = :UserInfo.getUserId() 
                LIMIT 1
            ];
            taskToUpdate.Status__c = status;
            update taskToUpdate;
        } catch (Exception e) {
            throw new AuraHandledException('Error updating task: ' + e.getMessage());
        }
    }

    @AuraEnabled
    public static void deleteTask(Id taskId){
        try {
            Task__c taskToDelete = [
                SELECT Id 
                FROM Task__c 
                WHERE Id = :taskId AND User__c = :UserInfo.getUserId() 
                LIMIT 1
            ];
            delete taskToDelete;
        } catch (Exception e) {
            throw new AuraHandledException('Error deleting task: ' + e.getMessage());
        }
    }
}
