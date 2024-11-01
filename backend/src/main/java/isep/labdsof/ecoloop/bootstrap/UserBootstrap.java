package isep.labdsof.ecoloop.bootstrap;

import isep.labdsof.ecoloop.model.user.EcoMonthProgressDomain;
import isep.labdsof.ecoloop.model.user.UserDomain;
import isep.labdsof.ecoloop.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class UserBootstrap implements CommandLineRunner {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    public UserBootstrap(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    private final static String password = "password";

    @Override
    public void run(String... args) throws Exception {
        UserDomain user1 = new UserDomain();
        user1.setId("67250887c2e60728c955dbcb");
        user1.setUsername("bob");
        user1.setPassword(passwordEncoder.encode(password));
        user1.setEmail("bob@example.com");
        user1.setTotalEcoXp(500);
        user1.setWonQuizzes("10");
        EcoMonthProgressDomain ecoMonthProgressDomain1 = new EcoMonthProgressDomain();
        ecoMonthProgressDomain1.setMonth(11);
        ecoMonthProgressDomain1.setYear(2024);
        ecoMonthProgressDomain1.setMonthEcoXp(100);
        user1.setMonthProgress(ecoMonthProgressDomain1);

        UserDomain user2 = new UserDomain();
        user2.setId("67250888c2e60728c955dbcc");
        user2.setUsername("alice");
        user2.setPassword(passwordEncoder.encode(password));
        user2.setEmail("alice@example.com");
        user2.setTotalEcoXp(300);
        user2.setWonQuizzes("5");
        EcoMonthProgressDomain ecoMonthProgressDomain2 = new EcoMonthProgressDomain();
        ecoMonthProgressDomain2.setMonth(11);
        ecoMonthProgressDomain2.setYear(2024);
        ecoMonthProgressDomain2.setMonthEcoXp(100);
        user2.setMonthProgress(ecoMonthProgressDomain2);

        addUserIfNotExists(user1);
        addUserIfNotExists(user2);
    }

    private void addUserIfNotExists(UserDomain user) {
        boolean exists = userRepository.findByUsername(user.getUsername()).isPresent();
        if (!exists) {
            userRepository.save(user);
        }
    }
}