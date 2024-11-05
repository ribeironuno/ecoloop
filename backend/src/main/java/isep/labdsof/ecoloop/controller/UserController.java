package isep.labdsof.ecoloop.controller;

import io.swagger.v3.oas.annotations.tags.Tag;
import isep.labdsof.ecoloop.dtos.UserDto;
import isep.labdsof.ecoloop.exceptions.NotFoundException;
import isep.labdsof.ecoloop.services.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Tag(name = "User Controller", description = "Endpoint for handling the logic related to the user")
@RestController
@RequestMapping(path = "/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserDto> getUserInfo(@PathVariable String id) throws NotFoundException {
        UserDto quiz = userService.getUserInfo(id);
        return new ResponseEntity<>(quiz, HttpStatus.OK);
    }

    @PostMapping("/{id}/recycle")
    public ResponseEntity<UserDto> recycle(
            @PathVariable String id,
            @RequestParam("token") String token
    ) throws NotFoundException {
        UserDto quiz = userService.getUserInfo(id);
        return new ResponseEntity<>(quiz, HttpStatus.OK);
    }

}
