
package com.preptrack.backend;

public class Task {

    private int id;
    private String subject;
    private String task;
    private boolean completed;

    public Task(int id, String subject, String task, boolean completed) {
        this.id = id;
        this.subject = subject;
        this.task = task;
        this.completed = completed;
    }

    public int getId() {
        return id;
    }

    public String getSubject() {
        return subject;
    }

    public String getTask() {
        return task;
    }

    public boolean isCompleted() {
        return completed;
    }
}
