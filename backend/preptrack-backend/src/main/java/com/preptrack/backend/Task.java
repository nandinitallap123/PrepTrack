
package com.preptrack.backend;

public class Task {

    private int id;
    private String subject;
    private String task;
    private boolean completed;

    public Task() {
    }

    public Task(int id, String subject, String task, boolean completed) {
        this.id = id;
        this.subject = subject;
        this.task = task;
        this.completed = completed;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getTask() {
        return task;
    }

    public void setTask(String task) {
        this.task = task;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }
}
