
package com.preptrack.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/")
    public String home() {
        return "Welcome to PrepTrack Backend!";
    }

    @GetMapping("/api")
    public String apiInfo() {
        return "PrepTrack REST API is running!";
    }
}
