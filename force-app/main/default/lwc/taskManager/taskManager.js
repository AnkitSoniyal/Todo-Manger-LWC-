import { LightningElement, track, wire } from 'lwc';
import getTasks from '@salesforce/apex/TaskController.getTasks';
import addTask from '@salesforce/apex/TaskController.addTask';
import updateTask from '@salesforce/apex/TaskController.updateTask';
import deleteTask from '@salesforce/apex/TaskController.deleteTask';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class TaskManager extends LightningElement {
    currentTime;
    greeting;
    @track newTask='';
    @track tasks=[];

    @wire(getTasks)
    wiredTask({data,error}){
        if(data){
            this.tasks=data;
        }else if(error){
            console.error(error);
            this.showToast('Error',error.body.message,'error');
        }
    }

    connectedCallback(){
        this.updateTimeAndGreeting();
        setInterval(()=>{
            this.updateTimeAndGreeting();
        },1000);
    }



    updateTimeAndGreeting(){
        const now=new Date();
        let hours=now.getHours();
        this.currentTime=now.toLocaleTimeString();

        if(hours<12)this.greeting='Good Morning';
        else if(hours<17)this.greeting='Good Afternoon';
        else this.greeting='Good Evening';
    }

    handleInputChange(event){
        this.newTask=event.target.value;
    }

    addTaskHandler(){
        if(this.newTask.trim()){
            addTask({taskName:this.newTask}).then(result=>{
                this.tasks=[result,...this.tasks]
                this.showToast('Success', 'Task added', 'success');
                this.newTask='';
            }).catch(error=>{
                this.showToast('Error',error.body.message,'error');
            })
        }else{
            this.showToast('Error','Please enter your Task.','error');
        }
    }

        toggleTask(event) {
        const taskId = event.currentTarget.dataset.id;
        const task = this.tasks.find(t => t.Id === taskId);
        const newStatus = task.Status__c === 'Pending' ? 'Completed' : 'Pending';

        updateTask({ taskId: taskId, status: newStatus })
            .then(() => {
                this.tasks = this.tasks.map(t =>
                    t.Id === taskId ? { ...t, Status__c: newStatus } : t
                );
                this.showToast('Success', 'Task updated', 'success');
            })
            .catch(error => {
                this.showToast('Error', error.body.message, 'error');
            });
    }
    deleteTaskHandler(event) {
        const taskId = event.currentTarget.dataset.id;
        deleteTask({ taskId })
            .then(() => {
                this.tasks = this.tasks.filter(t => t.Id !== taskId);
                this.showToast('Success', 'Task deleted', 'success');
            })
            .catch(error => {
                this.showToast('Error', error.body.message, 'error');
            });
    }

    get upcomingTasks(){
        return this.tasks.filter(task=>task.Status__c==='Pending');
    }

    get completedTasks(){
        return this.tasks.filter(task=>task.Status__c==='Completed');
    }

 showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }   
}