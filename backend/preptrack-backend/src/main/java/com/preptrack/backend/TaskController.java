
package com.preptrack.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
public class TaskController {

    @GetMapping("/api/tasks")
    public List<Map<String, Object>> getTasks() {

        Map<String, Object> task1 = Map.of(
                "id", 1,
                "subject", "Java",
                "task", "Learn OOP concepts",
                "completed", false
        );

        Map<String, Object> task2 = Map.of(
                "id", 2,
                "subject", "DSA",
                "task", "Practice arrays",
                "completed", false
        );

        Map<String, Object> task3 = Map.of(
                "id", 3,
                "subject", "SQL",
                "task", "Practice SQL queries",
                "completed", true
        );

        return List.of(task1, task2, task3);
    }
}
