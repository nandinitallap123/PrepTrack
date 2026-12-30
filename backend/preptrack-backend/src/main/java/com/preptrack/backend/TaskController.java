
package com.preptrack.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class TaskController {

    private List<Task> tasks = List.of(
            new Task(1, "Java", "Learn OOP concepts", false),
            new Task(2, "DSA", "Practice arrays", false),
            new Task(3, "SQL", "Practice SQL queries", true),
            new Task(4, "English", "Practice spoken English", false)
    );

    @GetMapping("/api/tasks")
    public List<Task> getTasks() {
        return tasks;
    }

    @GetMapping("/api/tasks/{id}")
    public Task getTaskById(@PathVariable int id) {

        for (Task task : tasks) {

            if (task.getId() == id) {
                return task;
            }
        }

        return null;
    }
}
