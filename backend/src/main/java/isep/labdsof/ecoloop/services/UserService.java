package isep.labdsof.ecoloop.services;

import isep.labdsof.ecoloop.dtos.UserDto;
import isep.labdsof.ecoloop.exceptions.NotFoundException;
import isep.labdsof.ecoloop.model.user.UserDomain;
import isep.labdsof.ecoloop.repositories.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public UserDto getUserInfo(String id) throws NotFoundException {
        UserDomain userDomain = this.userRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("User not found"));

        return new UserDto(userDomain);
    }
}
